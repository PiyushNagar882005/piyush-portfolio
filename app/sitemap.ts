import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://piyush-portfolio.vercel.app',
      lastModified: new Date(),
    },
  ]
}