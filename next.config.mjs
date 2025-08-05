/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com', // Allow example.com placeholders
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com', // Allow Firebase Storage
        port: '',
        pathname: '/**',
      },
      // Add any other hostnames you might need in the future here
    ],
  },
};

export default nextConfig;
