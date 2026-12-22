import { NextResponse } from "next/server";

import { isEditor } from '@/lib/cmsAuth';

export default function proxy(request) {
    const { pathname } = request.nextUrl;
    if (pathname.startsWith('/api/')) {
        if (pathname !== '/api/tokengen' && request.method !== 'GET' && !isEditor(request)) {
            return new NextResponse('Unauthorized', { status: 401 });
        }
    } else if (!isEditor(request)) {
        return NextResponse.redirect(new URL('/tokengen', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/api/:path*", "/cms/:path*", "/editor/:path*"],
};
