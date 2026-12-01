/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  images: {
    domains: [
        "media-exp1.licdn.com",
        "lh3.googleusercontent.com"
    ]
  },
  // This site moved: send every page to the same path on robertoduran.dev
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://robertoduran.dev/:path*",
        statusCode: 301,
      },
    ];
  },
  experimental:{
    appDir: true,
    swcMinify: true,
  }
}
