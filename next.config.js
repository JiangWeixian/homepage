const repoOwner = process.env.VERCEL
  ? process.env.NEXT_PUBLIC_VERCEL_GIT_REPO_OWNER
  : 'JiangWeixian'
const repoName = process.env.VERCEL
  ? process.env.NEXT_PUBLIC_VERCEL_GIT_REPO_SLUG
  : 'homepage'

if (process.env.VERCEL) {
  console.log('[Nextjs] running on platform vercel')
} else if (process.env.NODE_ENV === 'development') {
  console.log('info  - lanUrl:', `http://${require('address').ip()}:3000`)
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  transpilePackages: ['next-mdx-remote'],
  env: {
    REPO_OWNER: repoOwner,
    REPO_NAME: repoName,
  },
  images: {
    ...(process.env.NODE_ENV === 'development' && { dangerouslyAllowLocalIP: true }),
    remotePatterns: [
      { protocol: 'https', hostname: 'github.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'user-images.githubusercontent.com' },
      { protocol: 'https', hostname: 'realme-ten.vercel.app' },
      { protocol: 'https', hostname: 'neo-docs.netlify.app' },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: 'default-src \'self\'; script-src \'none\'; sandbox;',
  },
  outputFileTracingIncludes: {
    '/issues/id/[id]': ['./node_modules/shiki/**/*'],
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
}

module.exports = nextConfig
