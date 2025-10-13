/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    output: 'export',
    distDir: "_static",
    images: {
        unoptimized: true
    },
    webpack: (config) => {
        config.resolve.alias = {
            ...(config.resolve.alias ?? {}),
        };
        return config;
    },
}

module.exports = nextConfig
