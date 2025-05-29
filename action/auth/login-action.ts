"use server";

import { cookies } from "next/headers";
import { validateLogin } from "../../app/(website)/(auth)/_lib/validators";
import { redirect } from "next/navigation";
import crypto from "crypto";

export type LoginState = {
  success?: boolean;
  message?: string;
  errors?: {
    email?: string[];
    password?: string[];
    general?: string;
  };
};

export type UserData = {
  id: string;
  email: string;
  name?: string;
  role?: string;
};

// Generate a secure random token
function generateSecureToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Generate a simple signed token (without JWT)
function generateSignedToken(userData: UserData): string {
  const timestamp = Date.now();
  const expiresAt = timestamp + (7 * 24 * 60 * 60 * 1000); // 7 days from now
  
  const tokenData = {
    user: userData,
    timestamp,
    expiresAt,
    sessionId: generateSecureToken(),
  };
  
  const tokenString = JSON.stringify(tokenData);
  const signature = createSignature(tokenString);
  
  // Combine token data and signature
  const signedToken = Buffer.from(tokenString).toString('base64') + '.' + signature;
  
  return signedToken;
}

// Create HMAC signature for token
function createSignature(data: string): string {
  const secret = process.env.AUTH_SECRET || 'fallback-secret-change-in-production';
  return crypto.createHmac('sha256', secret).update(data).digest('hex');
}

// Verify signed token
function verifySignedToken(signedToken: string): UserData | null {
  try {
    const [tokenBase64, signature] = signedToken.split('.');
    
    if (!tokenBase64 || !signature) {
      return null;
    }
    
    const tokenString = Buffer.from(tokenBase64, 'base64').toString('utf8');
    const expectedSignature = createSignature(tokenString);
    
    // Verify signature
    if (signature !== expectedSignature) {
      return null;
    }
    
    const tokenData = JSON.parse(tokenString);
    
    // Check if token is expired
    if (Date.now() > tokenData.expiresAt) {
      return null;
    }
    
    return tokenData.user;
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}

// Updated user authentication with role-based restrictions
async function authenticateUser(email: string, password: string): Promise<UserData | null> {
  // Restricted users for admin and museum-owner roles
  const restrictedUsers: Record<string, { password: string; userData: UserData }> = {
    "admin@example.com": {
      password: "admin123",
      userData: {
        id: crypto.randomUUID(),
        email: "admin@example.com", 
        name: "Admin User",
        role: "admin"
      }
    },
    "museum-owner@example.com": {
      password: "museum123",
      userData: {
        id: crypto.randomUUID(),
        email: "museum-owner@example.com",
        name: "Museum Owner",
        role: "museum-owner"
      }
    }
  };

  // Check if this is a restricted user (admin or museum-owner)
  const restrictedUser = restrictedUsers[email];
  if (restrictedUser) {
    // For restricted roles, password must match exactly
    if (restrictedUser.password !== password) {
      return null;
    }
    return restrictedUser.userData;
  }

  // For all other emails, allow login as visitor with any password
  // You can add password validation here if needed, or keep it simple
  if (password && password.length > 0) {
    // Generate visitor user data
    const visitorUserData: UserData = {
      id: crypto.randomUUID(),
      email: email,
      name: extractNameFromEmail(email), // Extract name from email
      role: "visitor"
    };
    
    return visitorUserData;
  }

  // If no password provided, return null
  return null;
}

// Helper function to extract name from email
function extractNameFromEmail(email: string): string {
  const localPart = email.split('@')[0];
  // Convert dots and underscores to spaces and capitalize
  return localPart
    .replace(/[._]/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}

// Set authentication cookies
async function setAuthenticationCookies(userData: UserData): Promise<void> {
  const cookieStore = await cookies();
  const isProduction = process.env.NODE_ENV === "production";
  
  // Generate signed token
  const authToken = generateSignedToken(userData);
  
  // Generate session token for additional security
  const sessionToken = generateSecureToken();
  
  const secureCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
  };

  // Set main authentication token
  cookieStore.set("auth-token", authToken, {
    ...secureCookieOptions,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // Set session token
  cookieStore.set("session-token", sessionToken, {
    ...secureCookieOptions,
    maxAge: 60 * 60 * 24 * 1, // 1 day (shorter for security)
  });

  // Set user data (readable by client)
  cookieStore.set("user-data", JSON.stringify({
    id: userData.id,
    email: userData.email,
    name: userData.name,
    role: userData.role,
    loginTime: new Date().toISOString(),
  }), {
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // Set login timestamp
  cookieStore.set("login-time", Date.now().toString(), {
    ...secureCookieOptions,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

// Helper function to get redirect URL based on user role
function getRedirectUrlByRole(role: string): string {
  switch (role) {
    case "admin":
      return "/admin/overview";
    case "museum-owner":
      return "/museum-owner/overview";
    case "visitor":
    default:
      return "/";
  }
}

export async function loginAction(
  prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  try {
    // Validate form data with Zod
    const validation = validateLogin(formData);
    
    if (!validation.success) {
      return {
        success: false,
        errors: validation.error.flatten().fieldErrors,
      };
    }

    const { email, password } = validation.data;

    // Authenticate user with updated logic
    const userData = await authenticateUser(email, password);
    
    if (!userData) {
      // Add small delay to prevent timing attacks
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: false,
        errors: { general: "Invalid credentials" },
      };
    }

    // Set authentication cookies
    await setAuthenticationCookies(userData);

    // Log successful login
    console.log(`✅ User ${userData.email} logged in successfully as ${userData.role}`);
    console.log(`🕐 Login time: ${new Date().toISOString()}`);
    console.log(`👤 User ID: ${userData.id}`);

    // Get redirect URL based on user role
    const redirectUrl = getRedirectUrlByRole(userData.role || "visitor");
    console.log(`🔀 Redirecting to: ${redirectUrl}`);

    // Redirect based on user role
    redirect(redirectUrl);

  } catch (error) {
    console.error("❌ Login error:", error);
    
    // Handle redirect errors (don't catch these)
    if (error instanceof Error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    
    return {
      success: false,
      errors: { 
        general: "An error occurred during login. Please try again." 
      },
    };
  }
}

// Helper function to get current authenticated user
export async function getCurrentAuthenticatedUser(): Promise<UserData | null> {
  try {
    const cookieStore = await cookies();
    const authToken = cookieStore.get("auth-token");
    
    if (!authToken?.value) {
      return null;
    }

    return verifySignedToken(authToken.value);
  } catch (error) {
    console.error("Error getting authenticated user:", error);
    return null;
  }
}

// Check if user is authenticated
export async function isUserAuthenticated(): Promise<boolean> {
  const user = await getCurrentAuthenticatedUser();
  return user !== null;
}

// Check if user has specific role
export async function hasRole(role: string): Promise<boolean> {
  const user = await getCurrentAuthenticatedUser();
  return user?.role === role;
}

// Check if user is admin
export async function isAdmin(): Promise<boolean> {
  return await hasRole("admin");
}

// Check if user is museum owner
export async function isMuseumOwner(): Promise<boolean> {
  return await hasRole("museum-owner");
}

// Check if user is visitor
export async function isVisitor(): Promise<boolean> {
  return await hasRole("visitor");
}

// Logout action
export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  
  // List of cookies to clear
  const authCookies = [
    "auth-token",
    "session-token", 
    "user-data",
    "login-time"
  ];

  // Clear all authentication cookies
  authCookies.forEach(cookieName => {
    cookieStore.set(cookieName, "", {
      expires: new Date(0), // Set to past date to delete
      path: "/",
      httpOnly: true,
    });
  });

  console.log("🚪 User logged out successfully");
  
  redirect("/login");
}