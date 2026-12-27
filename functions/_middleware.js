import { onRequest as botProtection } from './api/bot-protection.js';
import { onRequest as sendchap } from './api/sendchap.js';

export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);

        // Route /api/sendchap → sendchap.js
        if (url.pathname === '/api/sendchap') {
            return sendchap({ request, env, ctx });
        }

        // Sinon : bot-protection
        const fakeContext = {
            request,
            env,
            next: () => env.ASSETS.fetch(request),
        };
        return botProtection(fakeContext);
    },
};