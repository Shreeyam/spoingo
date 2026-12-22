import { createHash, timingSafeEqual } from 'node:crypto';

function digest(value) {
    return createHash('sha256').update(value).digest();
}

// Preserve existing CMS sessions and reject access when authentication isn't configured.
export function issueToken(secret) {
    const configured = process.env.AUTH_SECRET;
    if (!configured?.trim() || typeof secret !== 'string') return null;
    const expected = digest(configured);
    return timingSafeEqual(digest(secret), expected) ? expected.toString('hex') : null;
}

export function isEditor(request) {
    const configured = process.env.AUTH_SECRET;
    const token = request.cookies.get('auth-token')?.value;
    if (!configured?.trim() || !/^[a-f0-9]{64}$/.test(token)) return false;
    return timingSafeEqual(Buffer.from(token, 'hex'), digest(configured));
}
