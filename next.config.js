/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/leetcode", destination: "/", permanent: false },
      { source: "/leetcode/:path*", destination: "/", permanent: false },
      { source: "/projects", destination: "/", permanent: false },
      { source: "/work", destination: "/", permanent: false },
      { source: "/guestbook", destination: "/", permanent: false },
      { source: "/posts", destination: "/", permanent: false },
      { source: "/posts/:path*", destination: "/", permanent: false },
    ];
  },
};

module.exports = nextConfig;
