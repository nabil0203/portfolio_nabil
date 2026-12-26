import type { MetadataRoute } from 'next'
import { siteMetadata } from '@/data/portfolioData'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteMetadata.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
