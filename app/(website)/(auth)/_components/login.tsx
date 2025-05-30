"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms } from "iconsax-reactjs";
import Link from "next/link";
import React, { FC, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Image from "next/image";

// Zod validation schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email cannot be empty")
    .email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password cannot be empty")
    .min(8, "Password must have at least 8 characters")
    .max(20, "Password cannot exceed 20 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

// User interface with roles
interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'museum-owner' | 'visitor';
  name: string;
}

// Session interface
interface UserSession {
  id: string;
  email: string;
  role: 'admin' | 'museum-owner' | 'visitor';
  name: string;
  isLoggedIn: boolean;
  loginTime: string;
  expiresAt: string;
  lastActivity?: string;
}

// Session management utilities
class SessionManager {
  private static readonly SESSION_KEY = "userSession";
  private static readonly ROLE_KEY = "userRole";
  private static readonly SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours
  private static readonly ACTIVITY_REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes

  // Create new session
  static createSession(user: User): UserSession {
    const now = new Date();
    const session: UserSession = {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      isLoggedIn: true,
      loginTime: now.toISOString(),
      expiresAt: new Date(now.getTime() + this.SESSION_DURATION).toISOString(),
      lastActivity: now.toISOString(),
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      localStorage.setItem(this.ROLE_KEY, user.role);
    }

    return session;
  }

  // Get current session
  static getSession(): UserSession | null {
    if (typeof window === 'undefined') return null;

    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      if (!sessionData) return null;

      const session: UserSession = JSON.parse(sessionData);
      return this.validateSession(session) ? session : null;
    } catch (error) {
      console.error("Error parsing session data:", error);
      this.clearSession();
      return null;
    }
  }

  // Validate session expiration
  static validateSession(session: UserSession): boolean {
    const now = new Date();
    const expiresAt = new Date(session.expiresAt);

    if (now > expiresAt) {
      console.log("Session expired");
      this.clearSession();
      return false;
    }

    return true;
  }

  // Refresh session expiration
  static refreshSession(): UserSession | null {
    const session = this.getSession();
    if (!session) return null;

    const now = new Date();
    const lastActivity = session.lastActivity ? new Date(session.lastActivity) : new Date(session.loginTime);
    
    // Only refresh if last activity was more than the refresh interval ago
    if (now.getTime() - lastActivity.getTime() > this.ACTIVITY_REFRESH_INTERVAL) {
      session.expiresAt = new Date(now.getTime() + this.SESSION_DURATION).toISOString();
      session.lastActivity = now.toISOString();
      
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      }
      
      console.log("Session refreshed");
    }

    return session;
  }

  // Update last activity
  static updateActivity(): void {
    const session = this.getSession();
    if (session) {
      session.lastActivity = new Date().toISOString();
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      }
    }
  }

  // Check if user is logged in
  static isLoggedIn(): boolean {
    const session = this.getSession();
    return session?.isLoggedIn === true;
  }

  // Get user role
  static getUserRole(): string | null {
    if (typeof window === 'undefined') return null;
    
    const session = this.getSession();
    return session?.role || localStorage.getItem(this.ROLE_KEY);
  }

  // Get user info
  static getUserInfo(): Partial<UserSession> | null {
    const session = this.getSession();
    if (!session) return null;

    return {
      id: session.id,
      email: session.email,
      role: session.role,
      name: session.name,
    };
  }

  // Clear session (logout)
  static clearSession(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.SESSION_KEY);
      localStorage.removeItem(this.ROLE_KEY);
    }
  }

  // Get session time remaining
  static getTimeRemaining(): number {
    const session = this.getSession();
    if (!session) return 0;

    const now = new Date();
    const expiresAt = new Date(session.expiresAt);
    return Math.max(0, expiresAt.getTime() - now.getTime());
  }

  // Format time remaining
  static formatTimeRemaining(): string {
    const timeRemaining = this.getTimeRemaining();
    if (timeRemaining === 0) return "Expired";

    const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }
}

export const LoginForm: FC = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Check if user is already logged in
  useEffect(() => {
    if (SessionManager.isLoggedIn()) {
      const userRole = SessionManager.getUserRole();
      const userInfo = SessionManager.getUserInfo();
      
      // Refresh session on component mount
      SessionManager.refreshSession();
      
      // Redirect based on role
      switch (userRole) {
        case 'admin':
          router.push("/admin/overview");
          break;
        case 'museum-owner':
          router.push("/museum-owner/overview");
          break;
        case 'visitor':
          router.push("/");
          break;
        default:
          router.push("/");
      }
      
      if (userInfo?.name) {
        toast.info(`Welcome back, ${userInfo.name}!`);
      }
    }
  }, [router]);

  // Set up activity tracking
  useEffect(() => {
    const handleActivity = () => {
      if (SessionManager.isLoggedIn()) {
        SessionManager.updateActivity();
      }
    };

    // Track user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => {
      document.addEventListener(event, handleActivity, { passive: true });
    });

    // Set up session refresh interval
    const refreshInterval = setInterval(() => {
      if (SessionManager.isLoggedIn()) {
        SessionManager.refreshSession();
      }
    }, 60000); // Check every minute

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity);
      });
      clearInterval(refreshInterval);
    };
  }, []);

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);

    // Mock users with different roles
    const mockUsers: User[] = [
      {
        id: "1",
        email: "admin@selamonty.com",
        password: "admin123",
        role: "admin",
        name: "System Administrator",
      },
      {
        id: "2", 
        email: "owner@museum.com",
        password: "owner123",
        role: "museum-owner",
        name: "Museum Owner",
      },
      {
        id: "3",
        email: "visitor@example.com", 
        password: "visitor123",
        role: "visitor",
        name: "Museum Visitor",
      }
    ];

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if user exists in mock data
      const user = mockUsers.find(
        u => u.email === data.email && u.password === data.password
      );

      if (user) {
        // Create session using SessionManager
        const session = SessionManager.createSession(user);
        
        toast.success(`Welcome ${user.name}! Login successful!`);
        console.log("Session created:", {
          user: user.name,
          role: user.role,
          expiresAt: session.expiresAt,
          timeRemaining: SessionManager.formatTimeRemaining()
        });
        
        // Redirect based on role
        switch (user.role) {
          case 'admin':
            router.push("/admin/overview");
            break;
          case 'museum-owner':
            router.push("/museum-owner/overview");  
            break;
          case 'visitor':
            router.push("/");
            break;
          default:
            router.push("/");
        }
      } else {
        toast.error("Invalid email or password!");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

 

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto w-[33.5rem] mt-20 lg:mt-0 flex flex-col justify-start"
      >
        <div className="flex flex-col">
          <h2 className="text-h4 md:text-4xl text-primary-700">
            Welcome to SelaMonty!
          </h2>
          <h1 className="text-h4 pt-2">Login</h1>
        </div>

        <fieldset className="flex flex-col gap-8 mt-5 relative z-10">
          {/* Email Field */}
          <div className="flex flex-col w-full gap-2">
            <Label htmlFor="email">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Email..."
              startIcon={<Sms className="h-5 w-5 text-gray-400" />}
              {...register("email")}
              className={errors.email ? "border-primary-500" : ""}
            />
            {errors.email && (
              <span className="text-primary-500 text-sm mt-1">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password Field */}
          <div className="flex flex-col w-full gap-2">
            <Label htmlFor="password">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              startIcon={<Key className="h-5 w-5 text-gray-400" />}
              togglePassword={true}
              {...register("password")}
              className={errors.password ? "border-primary-500" : ""}
            />
            {errors.password && (
              <span className="text-primary-500 text-sm mt-1">
                {errors.password.message}
              </span>
            )}

            <Link
              href="/forgot-password"
              className="self-end text-primary-700 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full text-white"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

         

          {/* Registration and Google Sign-in */}
          <div className="flex flex-col w-full gap-5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-900">
                Don&apos;t have an account?
              </span>
              <Link
                href="/register"
                className="text-primary-700 hover:underline"
              >
                Register
              </Link>
            </div>
            <button
              type="button"
              className="flex items-center justify-center gap-2 bg-white rounded-md border border-gray-400 px-4 py-2.5 hover:bg-gray-50 transition-colors"
            >
              <Image
                src="/auth/google.png"
                width={24}
                height={24}
                alt="Google"
              />
              <span className="font-medium text-gray-900">
                Sign up with Google
              </span>
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};

// Export SessionManager for use in other components
export { SessionManager };

// Additional utility functions for other components
export const useSession = () => {
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    const currentSession = SessionManager.getSession();
    setSession(currentSession);

    // Set up an interval to check session status
    const interval = setInterval(() => {
      const updatedSession = SessionManager.getSession();
      setSession(updatedSession);
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    SessionManager.clearSession();
    setSession(null);
    window.location.href = '/login';
  };

  const refreshSession = () => {
    const refreshedSession = SessionManager.refreshSession();
    setSession(refreshedSession);
    return refreshedSession;
  };

  return {
    session,
    isLoggedIn: SessionManager.isLoggedIn(),
    userRole: SessionManager.getUserRole(),
    userInfo: SessionManager.getUserInfo(),
    timeRemaining: SessionManager.formatTimeRemaining(),
    logout,
    refreshSession,
  };
};