// middleware.ts - Fixed route checking order
import { NextResponse } from "next/server"
import { NextRequest } from "next/server"
import { getSession } from "./utils/session"
// Define user roles
type UserRole = "ROLE_VISITOR" | "ROLE_MUSEUM_OWNER" | "ROLE_ADMIN" 

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  
  // IMPORTANT: Skip NextAuth API routes to prevent redirect loops
  if (pathname.startsWith('/api/auth')) {
    return NextResponse.next();
  }
  
  const session = await getSession();
  // Access your custom data
  const isLoggedIn = !!session;
  const userRole = session?.payload?.user?.appUserRegister?.role as UserRole;
  
  // Routes configuration by role
  const routes = {
    // Public routes (accessible by everyone, including anonymous users)
    public: [
      "/login",
    ],
    
    // Authentication routes (login, register, etc.)
    auth: [
      "/login",
      "/register", 
      "/forgot-password",
      "/reset-password"
    ],
    
    // Visitor routes (can make bookings)
    visitor: [
      "/",
      "/events",
      "/profile", 
      "/museum",
      "/faq",
      "about-us"
    ],
    
    // Museum-owner routes - Fixed to include dashboard
    museumOwner: [
      "/museum-owner/overview",
      "/museum-owner/museum",
      "/museum-owner/zone", 
      "/museum-owner/events",
      "/museum-owner/visitor",
      "/museum-owner/ticket",
      "/museum-owner/guides"
    ],
    
    // Admin-only routes (STRICTLY protected)
    admin: [
      "/admin/overview",
      "/admin/visitor",
      "/admin/museums"
    ],
  }

  // Route checking functions
  const isAuthRoute = routes.auth.includes(pathname)
  
  // FIXED: Check more specific routes FIRST (admin, museum owner) before general visitor routes
  const isAdminRoute = routes.admin.some(route => pathname.startsWith(route))
  const isMuseumOwnerRoute = routes.museumOwner.some(route => pathname.startsWith(route))
  const isVisitorRoute = routes.visitor.some(route => pathname.startsWith(route))

  // Handle authentication routes
  if (isAuthRoute) {
    // If user is already logged in, redirect to their dashboard
    if (isLoggedIn && userRole) {
      const dashboardUrl = getRoleDashboard(userRole)
      return NextResponse.redirect(new URL(dashboardUrl, req.nextUrl))
    }
        return NextResponse.next()
  }

  // FIXED: Handle role-specific route protection in correct order
  // Check MOST SPECIFIC routes first (admin, then museum owner, then visitor)
  
  // STRICT ADMIN PROTECTION - Only ROLE_ADMIN can access admin routes
  if (isAdminRoute) {
    return handleStrictAdminAccess(req, userRole, isLoggedIn)
  }

  if (isMuseumOwnerRoute) {
    return handleRoleAccess(req, 'ROLE_MUSEUM_OWNER', userRole, isLoggedIn)
  }

  if (isVisitorRoute) {
    return handleRoleAccess(req, 'ROLE_VISITOR', userRole, isLoggedIn)
  }

  // Allow access to public routes and any other unprotected routes
  return NextResponse.next()
}

// Helper function for STRICT admin access (only ROLE_ADMIN allowed)
function handleStrictAdminAccess(
  req: NextRequest,
  userRole: UserRole,
  isLoggedIn: boolean
): NextResponse {
  if (!isLoggedIn) {
    return redirectToLogin(req.nextUrl)
  }

  // ONLY ROLE_ADMIN can access admin routes - no exceptions
  if (userRole !== 'ROLE_ADMIN') {
    
    // Redirect to appropriate dashboard based on user role
    const dashboardUrl = getRoleDashboard(userRole)
    return NextResponse.redirect(new URL(dashboardUrl, req.nextUrl))
  }
  return NextResponse.next()
}

// FIXED: Better role access handling with proper logging
function handleRoleAccess(
  req: NextRequest, 
  requiredRole: UserRole, 
  userRole: UserRole, 
  isLoggedIn: boolean
): NextResponse {

  if (!isLoggedIn) {
    return redirectToLogin(req.nextUrl)
  }

  // Allow the required role or admin to access the route
  if (userRole !== requiredRole && userRole !== 'ROLE_ADMIN') {
    // Redirect to appropriate dashboard or unauthorized page
    const dashboardUrl = getRoleDashboard(userRole)
    return NextResponse.redirect(new URL(dashboardUrl, req.nextUrl))
  }

  return NextResponse.next()
}

// Helper function to get role-specific dashboard - Fixed paths
function getRoleDashboard(role: UserRole): string {
  switch (role) {
    case "ROLE_VISITOR":
      return '/'
    case 'ROLE_MUSEUM_OWNER':
      return "/museum-owner/overview"
    case 'ROLE_ADMIN':
      return "/admin/overview"
    default:
      return '/login' // Fallback to login for unknown roles
  }
}

// Helper function to redirect to login with callback
function redirectToLogin(nextUrl: URL): NextResponse {
  let callbackUrl = nextUrl.pathname
  if (nextUrl.search) {
    callbackUrl += nextUrl.search
  }
  
  const encodedCallbackUrl = encodeURIComponent(callbackUrl)
  return NextResponse.redirect(
    new URL(`/login?callbackUrl=${encodedCallbackUrl}`, nextUrl)
  )
}

// NextAuth.js recommended matcher - Updated to exclude NextAuth API routes
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico).*)',
  ],
}