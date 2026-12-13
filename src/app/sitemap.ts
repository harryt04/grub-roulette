import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: process.env.NEXT_PUBLIC_BASE_URL || 'https://grub.harryt.dev',
      lastModified: new Date(),
    },
  ]
}
