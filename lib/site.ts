import type { Metadata } from 'next'

// Datos generales del sitio, compartidos por los metadatos de las páginas.
export const SITE_URL = 'https://portfolio-celes.vercel.app'
export const SITE_NAME = 'Celeste Palacios · Portfolio'

// Las imágenes de public/og/ se exportan a 2x de 1200 × 627.
const OG_IMAGE_SIZE = { width: 2400, height: 1254 }

// Metadatos para la vista previa al compartir un link (LinkedIn, X, etc.).
// openGraph reemplaza por completo al del layout, por eso se repite siteName.
export function shareMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  image: string
  type?: 'website' | 'article'
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = [{ url: image, ...OG_IMAGE_SIZE, alt: title }]
  return {
    openGraph: { title, description, siteName: SITE_NAME, type, url: path, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
