/** @type {import('next').NextConfig} */
const nextConfig = {
  // La compilation garde le contrôle de types via l’API de TypeScript 6.
  experimental: { useTypeScriptCli: false },
  async redirects() {
    return [
      { source: '/a_propos', destination: '/a-propos', permanent: true },
      { source: '/formation', destination: '/parcours', permanent: true },
      ...[
        'linux-environnement-developpement',
        'raspberry-pi-reseaux',
        'depannage-informatique',
        'auraprogress',
        'ia-automatisation',
      ].map((slug) => ({ source: `/projets/${slug}`, destination: `/developer-lab#${slug}`, permanent: true })),
    ]
  },
}

export default nextConfig
