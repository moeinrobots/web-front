import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    compress: true,
    async rewrites() {
        const api = (process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
        return [{ source: '/api/:path*', destination: `${api}/:path*` }];
    },
    async headers() {
        return [{
            source: '/api/:path*',
            headers: [
                { key: 'Cache-Control', value: 'private, no-store' },
                { key: 'x-vercel-enable-rewrite-caching', value: '0' },
            ],
        }];
    },
};

export default nextConfig;
