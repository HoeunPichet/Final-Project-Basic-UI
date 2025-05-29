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

// Mock user authentication - replace with your database logic
async function authenticateUser(email: string, password: string): Promise<UserData | null> {
  // Mock users database
  const users: Record<string, { password: string; userData: UserData }> = {
    "visitor@gmail.com": {
      password: "password123",
      userData: {
        id: crypto.randomUUID(),
        email: "visitor@gmail.com",
        name: "Bunath",
        role: "user"
      }
    },
    "admin@example.com": {
      password: "admin123",
      userData: {
        id: crypto.randomUUID(),
        email: "admin@example.com", 
        name: "Admin User",
        role: "admin"
      }
    }
  };

  const user = users[email];
  
  if (!user || user.password !== password) {
    return null;
  }

  return user.userData;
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

    // Authenticate user with real validation
    const userData = await authenticateUser(email, password);
    
    if (!userData) {
      // Add small delay to prevent timing attacks
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: false,
        errors: { general: "Invalid email or password" },
      };
    }

    // Set real authentication cookies
    await setAuthenticationCookies(userData);

    // Log successful login
    console.log(`✅ User ${userData.email} logged in successfully`);
    console.log(`🕐 Login time: ${new Date().toISOString()}`);
    console.log(`👤 User ID: ${userData.id}`);

    // Redirect to home page
    redirect("/");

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