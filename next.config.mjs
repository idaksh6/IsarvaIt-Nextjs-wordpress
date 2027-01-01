import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, "src");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prevent CI/Vercel build failures on linting or TypeScript errors
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Enable compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: [
      'framer-motion', 
      'gsap', 
      '@gsap/react', 
      'langchain', 
      '@langchain/core', 
      '@langchain/community', 
      '@langchain/openai',
      'lucide-react',
    ],
  },

  // Performance optimizations
  poweredByHeader: false,
  compress: true,

  async redirects() {
    return [
      // Hardware products live under /products/, not /product/
      {
        source: "/product/:slug(rfid-reader|r-lifi|vibration-sensor|hmi-display-board)",
        destination: "/products/:slug",
        permanent: true,
      },
      {
        source: "/product/hmi-:amp(&|%26)-display-board",
        destination: "/products/hmi-display-board",
        permanent: true,
      },
      {
        source: "/products/hmi-&-display-board",
        destination: "/products/hmi-display-board",
        permanent: true,
      },
      {
        source: "/products/hmi-%26-display-board",
        destination: "/products/hmi-display-board",
        permanent: true,
      },
      {
        source: "/product/asset-management-staging",
        destination: "/product/asset-management-software",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "https://blog.isarvait.com/",
        permanent: true,
      },
      {
        source: "/blog/:path*",
        destination: "https://blog.isarvait.com/:path*",
        permanent: true,
      },
      {
        source: "/service/wordpress-development-staging",
        destination: "/service/wordpress-development",
        permanent: true,
      },
      {
        source: "/wordpress-maintenance",
        destination: "/service/wordpress-development",
        permanent: true,
      },
      {
        source: "/ecommerce-maintenance",
        destination: "/product/woocommerce-development",
        permanent: true,
      },
      {
        source: "/woocommerce-maintenance-services",
        destination: "/product/woocommerce-development",
        permanent: true,
      },
      {
        source: "/website-maintenance",
        destination: "/service/website-maintenance-amc",
        permanent: true,
      },
      {
        source: "/product/poshact",
        destination: "/product/posh-compliance-software",
        permanent: true,
      },
      {
        source: "/product/laravel-application",
        destination: "/service/custom-laravel-application-development",
        permanent: true,
      },
      {
        source: "/hrms-pricing",
        destination: "/product/hrms-software/hrms-pricing",
        permanent: true,
      },
      {
        source: "/products/rdl-product",
        destination: "/products/data-logger-iiot-4-0-1",
        permanent: true,
      },
      {
        source: "/product/crm-application",
        destination: "/product/crm-software",
        permanent: true,
      },
      {
        source: "/product/erp-software",
        destination: "/service/erp-services",
        permanent: true,
      },
      {
        source: "/product/isarva-erp",
        destination: "/service/erp-services",
        permanent: true,
      },
      {
        source: "/isarva-nethra",
        destination: "/product/isarva-nethra",
        permanent: true,
      },
      {
        source: "/career/marketing-intern",
        destination: "/career/digital-marketing-intern",
        permanent: true,
      },
      {
        source: "/career/ai-video-creator",
        destination: "/career/digital-marketing-intern",
        permanent: true,
      },
    ];
  },
  
  // Turbopack configuration at the root (Next.js 15+)
  turbopack: {
    resolveAlias: {
      "@": srcDir,
      '@langchain/core/documents': '@langchain/core/dist/documents/index.js',
      '@langchain/core/runnables': '@langchain/core/dist/runnables/index.js',
      '@langchain/core/prompts': '@langchain/core/dist/prompts/index.js',
      '@langchain/core/output_parsers': '@langchain/core/dist/output_parsers/index.js',
    },
  },
  
  // Transpile LangChain packages for better ESM/CJS compatibility
  transpilePackages: [
    'langchain',
    '@langchain/core',
    '@langchain/community',
    '@langchain/openai',
  ],

  // Backward compatibility for Webpack
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": srcDir,
      '@langchain/core/documents': '@langchain/core/dist/documents/index.js',
      '@langchain/core/runnables': '@langchain/core/dist/runnables/index.js',
      '@langchain/core/prompts': '@langchain/core/dist/prompts/index.js',
      '@langchain/core/output_parsers': '@langchain/core/dist/output_parsers/index.js',
    };
    return config;
  },
};

export default nextConfig;
