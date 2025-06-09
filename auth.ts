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
        role: { label: "Role", type: "text" },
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
           
          if (response?.data.status === "OK") {
            return {
              ...response?.data,
              role: credentials.role as string || 'visitor',
            };
          } else {
            return response?.data || null; 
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
          scope: 'openid email profile'
        }
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ account, profile, user }, req) {
      console.log('🔍 signIn callback called', { 
        provider: account?.provider,
        hasIdToken: !!account?.id_token 
      });
      
      if (account?.provider === "google" && account?.id_token) {
        try {
          // Get the role from context
          const role = getRoleFromContext(req);
          console.log(`🔍 Determined role for Google auth: ${role}`);
          
          // Convert museum_owner to museum-owner for API endpoint
          const endpoint = role === 'museum_owner' ? 'museum-owner' : 'visitor';
          
          console.log(`🔍 Attempting Google auth for role: ${role}, endpoint: ${endpoint}`);
          
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auths/google/sign-in/${endpoint}`, {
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
            console.log(`✅ Google auth successful for ${role}:`, userData);
            
            // Store the user data and role in the account object
            (account as any).userData = userData;
            (account as any).userRole = role;
            
            return true;
          } else {
            const errorText = await response.text();
            console.error("❌ Google auth failed:", response.status, errorText);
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
      console.log('🔍 JWT callback called', { 
        trigger,
        hasUser: !!user,
        hasAccount: !!account,
        accountProvider: account?.provider 
      });
      
      // Handle credentials login
      if (user && !account?.provider) {
        token.user = user;
        if ((user as any).role) {
          token.role = (user as any).role;
          console.log(`🎯 Setting role from user in JWT: ${(user as any).role}`);
        }
      }
      
      // Handle Google login
      if (account?.provider === "google") {
        if (account?.id_token) {
          token.idToken = account.id_token;
        }
        
        // Store user data from Google auth response
        if ((account as any)?.userData) {
          token.user = (account as any).userData;
          console.log(`🎯 Setting user data from Google auth in JWT`);
        }
        
        // Store user role
        if ((account as any)?.userRole) {
          token.role = (account as any).userRole;
          console.log(`🎯 Setting role from Google auth in JWT: ${(account as any).userRole}`);
        }
      }
      
      return token;
    },

    async session({ session, token }) {
      console.log('🔍 Session callback called', { 
        hasTokenUser: !!token.user,
        tokenRole: token.role 
      });
      
      // Add user data to session
      if (token.user) {
        session.user = {
          ...session.user,
          ...token.user as any,
        };
      }
      
      // Add ID token to session
      if (token.idToken) {
        (session as any).idToken = token.idToken;
      }
      
      // Add role to session
      if (token.role) {
        (session as any).role = token.role;
        console.log(`🎯 Adding role to session: ${token.role}`);
      }
      
      return session;
    },

    async redirect({ url, baseUrl }) {
      console.log(`🔄 Redirect called with url: ${url}, baseUrl: ${baseUrl}`);
      
      // Handle redirects with role preservation
      const urlObj = new URL(url.startsWith('/') ? `${baseUrl}${url}` : url);
      const role = urlObj.searchParams.get('role');
      
      if (role) {
        console.log(`🔄 Preserving role in redirect: ${role}`);
        if (role === 'museum_owner') {
          return `${baseUrl}/museum-registration`;
        } else if (role === 'visitor') {
          return `${baseUrl}/visitor-dashboard`;
        }
      }
      
      // Default redirect behavior
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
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