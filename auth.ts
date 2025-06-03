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
          return null;
        }

        const loginCredentials: LoginCredentials = {
          email: credentials.email as string,
          password: credentials.password as string,
        };

        try {
          const response = await authService.loginService(loginCredentials);
          console.log("📊 Login response:", response);
          
          if (response.data.status === "OK") {
            console.log("✅ Login successful, user:", response.data.user);
            return response.data.user;
          } else {
            console.log("❌ Login failed:", response.data.errors);
            return null;
          }
        } catch (error) {
          console.error("❌ Authorization error:", error);
          return null;
        }
      },
    }),
    
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'openid email profile'
        }
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("🔐 SignIn callback:", { user, account, profile });
      
      if (account?.provider === "google" && account?.id_token) {
        try {
          const response = await fetch(`${process.env.NEXTAUTH_URL}/api/v1/auths/google/sign-in/visitor`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              idToken: account.id_token
            })
          });
          console.log("response:" , response)

          if (response.ok) {
            const userData = await response.json();
            console.log("✅ Google auth successful:", userData);
            return true;
          } else {
            console.error("❌ Google auth failed:", response.statusText);
            return false;
          }
        } catch (error) {
          console.error("❌ Error during Google authentication:", error);
          return false;
        }
      }
      
      return true;
    },

    async jwt({ token, user, account }) {
      console.log("🎫 JWT callback - user:", user, "token:", token, "account:", account);
      
      if (user) {
        token.user = user;
      }
      
      if (account?.provider === "google" && account?.id_token) {
        token.idToken = account.id_token;
      }
      
      return token;
    },

    async session({ session, token }) {
      console.log("👤 Session callback - token:", token, "session:", session);
      if (token.user) {
        session.user = {
          ...session.user,
          ...token.user as any,
        };
      }
      
      if (token.idToken) {
        (session as any).idToken = token.idToken;
      }
      
      console.log("📤 Final session:", session);
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
};

export const { auth, signIn, signOut, handlers } = NextAuth(config);