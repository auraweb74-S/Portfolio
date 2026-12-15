import { readFile } from 'node:fs/promises'
import { getCvFile } from '@/lib/cv'

export const dynamic = 'force-static'

export async function GET() {
  const file = getCvFile()
  if (!file) return new Response(null, { status: 404 })

  try {
    const pdf = await readFile(file.path)
    return new Response(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Steve-Saunier-CV.pdf"',
        'Content-Length': String(pdf.length),
        'X-Robots-Tag': 'noindex',
        ...(file.localReview && { 'Cache-Control': 'private, no-store' }),
      },
    })
  } catch (error) {
    // Le fichier a pu être retiré entre le rendu du lien et la demande.
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return new Response(null, { status: 404 })
    throw error
  }
}
