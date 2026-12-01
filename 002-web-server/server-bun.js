import { serve } from "bun";

serve({
    fetch(request) { 
        const url = new URL(request.url);
        if (url.pathname === '/') {
            return new Response('Hello Home ( Bun Server )', { status: 200 });
        } else if (url.pathname === '/bun-profile') {
            return new Response('Welcome to Bun Profile Page', { status: 200 });
        } else { 
            return new Response('404, Page Not Found!', { status: 404 });
        }
    },
    port: 3000,
    hostname: '127.0.0.1'
});
