import { isEditor } from '@/lib/cmsAuth';
// src/app/api/posts/route.js
import { getPostIDs } from '@/lib/db';

export async function GET(request) {
    const mode = request.nextUrl.searchParams.get('draft');
    const draft = mode === 'include' ? null : mode === 'only' ? 1 : 0;
    if (draft !== 0 && !isEditor(request)) return new Response('Unauthorized', { status: 401 });
    const postIDs = await getPostIDs(draft);
    return new Response(JSON.stringify(postIDs), {
        headers: { 'Content-Type': 'application/json' },
    });
}