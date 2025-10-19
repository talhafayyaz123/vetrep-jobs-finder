import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'

export async function middleware(request) {
	const requestHeaders = new Headers(request.headers)
	requestHeaders.set('path', request.nextUrl.pathname)

	// protecting routes
	if (request.nextUrl.pathname.includes('/dashboard') || request.nextUrl.pathname === '/vt/about' || request.nextUrl.pathname === '/vt/contact' || request.nextUrl.pathname === '/vt/experience' || request.nextUrl.pathname === '/vt/qualifications' || request.nextUrl.pathname === '/vt/location') {
		const token = await getToken({
			req: request,
			secret: process.env.NEXTAUTH_SECRET
		})

		const url = request.nextUrl.clone()
		url.pathname = '/'
		url.searchParams.set('auth', 'false')
		if (!token) return NextResponse.redirect(url)
	}

	return NextResponse.next({
		request: {
			headers: requestHeaders
		}
	})
}
