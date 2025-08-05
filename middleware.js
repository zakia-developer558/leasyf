import { NextResponse } from "next/server"
// Add JWT verification
import { jwtVerify } from "jose"

const JWT_SECRET = process.env.JWT_SECRET || "adddgufnc8wu3u4488372yds!cdbchvwekc@nrhfunxsvuh" // Replace with your actual secret or use env

// Define which routes require authentication
const protectedRoutes = [
  "/dashboard",
  "/dashboard/rental",
  "/dashboard/add-an-ad",
  "/dashboard/settings",
  "/dashboard/opinions",
  "/dashboard/favourite",
  "/dashboard/news",
  "/dashboard/notifications",
]

// Define authentication pages that logged-in users shouldn't access
const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"]

async function isTokenValid(token) {
  try {
    if (!token) return false
    // jose expects a Uint8Array secret
    const secret = new TextEncoder().encode(JWT_SECRET)
    await jwtVerify(token, secret)
    return true
  } catch {
    return false
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("token")?.value
  const isAuthenticated = await isTokenValid(token)

  // If trying to access a protected route while not authenticated
  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !isAuthenticated) {
    const url = new URL("/login", request.url)
    // Remove invalid token cookie if present
    const response = NextResponse.redirect(url)
    response.cookies.set("token", "", { maxAge: 0 })
    return response
  }

  // If trying to access auth pages while already authenticated
  if (authRoutes.includes(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public assets)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.svg$).*)",
  ],
}