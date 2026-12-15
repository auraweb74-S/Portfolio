/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/a_propos', destination: '/a-propos', permanent: true },
      { source: '/formation', destination: '/parcours', permanent: true },
    ]
  },
}

export default nextConfig
