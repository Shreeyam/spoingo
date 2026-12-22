import { NextResponse } from 'next/server';
import { issueToken } from '@/lib/cmsAuth';

export async function POST(request) {
    const body = await request.json().catch(() => null);
    const token = issueToken(body?.secret);
    if (token) {
        const response = NextResponse.json({ success: true });
        response.cookies.set("auth-token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });
        return response;
    } else {
        return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
    }
}
