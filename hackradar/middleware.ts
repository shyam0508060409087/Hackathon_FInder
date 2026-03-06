import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
    // Update Supabase session
    const response = await updateSession(request)

    // Protect /profile and /dashboard routes
    if (
        request.nextUrl.pathname.startsWith('/profile') ||
        request.nextUrl.pathname.startsWith('/dashboard')
    ) {
        // We need to create a fresh client to check the auth state securely here 
        // because updateSession only modifies cookies on the response object
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

        // Skip auth check if env vars aren't set (for local dev without supabase)
        if (!supabaseUrl || !supabaseKey) {
            console.warn('Middleware: Supabase env vars missing, skipping auth check')
            return response
        }

        const supabase = createServerClient(supabaseUrl, supabaseKey, {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value
                },
            },
        })

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            const redirectUrl = request.nextUrl.clone()
            redirectUrl.pathname = '/'
            redirectUrl.searchParams.set('auth', 'required')
            return NextResponse.redirect(redirectUrl)
        }
    }

    return response
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
