/* eslint-disable @typescript-eslint/no-explicit-any */
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthConfig, User } from "next-auth";
import authService, { LoginCredentials } from "./service/auth/auth.service";

const config: NextAuthConfig = {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials): Promise<User | null> => {
        if (!credentials?.email || !credentials?.password) {
          console.warn("❌ Missing email or password");
          return null;
        }

        const loginCredentials: LoginCredentials = {
          email: credentials.email as string,
          password: credentials.password as string,
        };
        
        try {
          const response = await authService.loginService(loginCredentials);
          
          // Check if response exists and has the expected structure
          if (response?.data?.status === "OK") {
            console.log("✅ Credentials login successful");
            return {
              id: response.data.id || response.data.userId,
              email: response.data.email,
              name: response.data.name,
              ...response.data
            };
          } else {
            console.warn("❌ Invalid credentials or server response:", response?.data);
            return null;
          }
        } catch (error) {
          console.error("❌ Error during credentials authorization:", error);
          return null;
        }
      },
    }),
    
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'openid email profile',
          access_type: "offline", // For refresh tokens
          prompt: "consent"
        }
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async signIn({ user, account }) {
      console.log("🔍 SignIn callback:", { provider: account?.provider, user: user?.email });
      
      if (account?.provider === "google" && account?.id_token) {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auths/google/sign-in/visitor`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              idToken: account.id_token
            })
          });
          
          if (response.ok) {
            const userData = await response.json();
            console.log("✅ Google auth successful:", userData);
            
            // Merge Google profile data with your backend response
            Object.assign(user, {
              id: userData.id || user.id,
              backendData: userData,
              provider: 'google'
            });
            
            return true;
          } else {
            const errorData = await response.text();
            console.error("❌ Google auth failed:", response.status, errorData);
            return false;
          }
        } catch (error) {
          console.error("❌ Error during Google authentication:", error);
          return false;
        }
      }
      
      return true;
    },

    async jwt({ token, user, account, trigger }) {
      console.log("🔍 JWT callback:", { trigger, hasUser: !!user, provider: account?.provider });
      
      // Initial sign in
      if (user) {
        token.user = user;
        token.provider = account?.provider;
      }
      
      // Handle Google tokens for refresh capability
      if (account?.provider === "google") {
        token.access_token = account.access_token;
        token.expires_at = account.expires_at;
        token.refresh_token = account.refresh_token;
        token.id_token = account.id_token;
      }
      
      // Check if access token needs refresh (for Google)
      if (token.provider === "google" && token.expires_at && token.refresh_token) {
        if (Date.now() < (token.expires_at as number) * 1000) {
          // Token is still valid
          return token;
        } else {
          // Token expired, try to refresh
          console.log("🔄 Refreshing Google access token...");
          return await refreshGoogleToken(token);
        }
      }
      
      return token;
    },

    async session({ session, token }) {
      console.log("🔍 Session callback:", { hasToken: !!token, hasUser: !!token.user });
      
      if (token.user) {
        session.user = {
          ...session.user,
          ...(token.user as any),
        };
      }
      
      if (token.id_token) {
        (session as any).idToken = token.id_token;
      }
      
      if (token.access_token) {
        (session as any).accessToken = token.access_token;
      }
      
      if (token.error) {
        (session as any).error = token.error;
      }
      
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/auth/error", // Custom error page
  },
  debug: process.env.NODE_ENV === "development",
};

// Helper function to refresh Google tokens
async function refreshGoogleToken(token: any) {
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        grant_type: "refresh_token",
        refresh_token: token.refresh_token,
      }),
    });

    const refreshedTokens = await response.json();

    if (!response.ok) {
      console.error("❌ Token refresh failed:", refreshedTokens);
      throw refreshedTokens;
    }

    console.log("✅ Token refreshed successfully");
    
    return {
      ...token,
      access_token: refreshedTokens.access_token,
      expires_at: Math.floor(Date.now() / 1000 + refreshedTokens.expires_in),
      refresh_token: refreshedTokens.refresh_token ?? token.refresh_token,
    };
  } catch (error) {
    console.error("❌ Error refreshing access token:", error);
    return {
      ...token,
      error: "RefreshTokenError",
    };
  }
}

export const { auth, signIn, signOut, handlers } = NextAuth(config);

// Type declarations for better TypeScript support
declare module "next-auth" {
  interface Session {
    error?: "RefreshTokenError";
    idToken?: string;
    accessToken?: string;
  }
  
  interface User {
    backendData?: any;
    provider?: string;
  }

  interface JWT {
    access_token?: string;
    expires_at?: number;
    refresh_token?: string;
    id_token?: string;
    error?: "RefreshTokenError";
    user?: any;
    provider?: string;
  }
}