const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**', // This wildcard allows all domains, update it later for stricter security
    },
  ],
},
};

///module.exports = withPWA(nextConfig);


// Temporarily bypassing the broken PWA wrapper for local development
module.exports = nextConfig;

/* Correct modern import syntax
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development', // This prevents caching issues while coding
});

/** @type {import('next').NextConfig} 
const nextConfig = {
  // your config options
};

module.exports = withPWA(nextConfig); 

(Note: If you use this later, ensure you actually run npm install next-pwa so the package is installed in your newly built node_modules folder).*/
