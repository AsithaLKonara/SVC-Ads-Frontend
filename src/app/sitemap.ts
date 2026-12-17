import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo/config';
import { API_URL } from '@/services/api';

export const dynamic = 'force-dynamic';
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/ads`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/how-it-works`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/safety`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/cookies`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  try {
    // Fetch categories sitemap data
    const catRes = await fetch(`${API_URL}/categories/sitemap`, { cache: 'no-store' });
    if (catRes.ok) {
      const categories = await catRes.json();
      categories.forEach((cat: any) => {
        if (cat.slug && cat.slug.trim()) {
          // Construct the URL path (handling subcategories if needed)
          const path = cat.parent ? `/${cat.parent.slug}/${cat.slug}` : `/${cat.slug}`;
          routes.push({
            url: `${siteConfig.url}${path}`,
            lastModified: new Date(cat.updatedAt || new Date()),
            changeFrequency: 'weekly',
            priority: 0.8,
          });
        }
      });
    }

    // Fetch ads sitemap data
    const adsRes = await fetch(`${API_URL}/ads/sitemap`, { cache: 'no-store' });
    if (adsRes.ok) {
      const ads = await adsRes.json();
      ads.forEach((ad: any) => {
        if (ad.slug && ad.slug.trim()) {
          routes.push({
            url: `${siteConfig.url}/ad/${ad.slug}`,
            lastModified: new Date(ad.updatedAt || new Date()),
            changeFrequency: 'weekly',
            priority: 0.7,
          });
        }
      });
    }
  } catch (error) {
    console.error('Error generating dynamic sitemap:', error);
  }

  return routes;
}
