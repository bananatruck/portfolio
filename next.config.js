/** @type {import('next').NextConfig} */
const nextConfig = {
    // For GitHub Pages deployment, uncomment the following line:
    // output: 'export',

    // For GitHub Pages subdirectory deployment, uncomment and set:
    // basePath: '/portfolio--main',

    images: {
        // For static export (GitHub Pages), set to true:
        // unoptimized: true,

        // Enable modern image formats for better compression
        formats: ['image/avif', 'image/webp'],
        // Allow remote images from picsum.photos
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'picsum.photos',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.transparenttextures.com',
                pathname: '/**',
            },
        ],
        // Optimize image loading
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    // KESH_OS, the desktop version of the site, is a static app in public/os.
    async rewrites() {
        return [{ source: '/os', destination: '/os/index.html' }];
    },
    // Security headers for every response. HSTS is added by the host.
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    // Only this site may frame its own pages (KESH_OS does).
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
                    // The camera is used by the KESH_OS Camera app; nothing else is needed.
                    { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
                ],
            },
        ];
    },
    // Optimize for production
    poweredByHeader: false,
    compress: true,
};

module.exports = nextConfig;
