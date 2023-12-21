import { BASE_URL as BaseUrl } from "@app/config/";

export default async function sitemap() {
  const date = new Date().toISOString();
  return [
    {
      url: `${BaseUrl}/`,
      lastModified: date,
      changefreq: "daily",
      priority: 1.0,
    },

    {
      url: `${BaseUrl}/services`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.6,
    },
    {
      url: `${BaseUrl}/case-studies`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.6,
    },
    {
      url: `${BaseUrl}/about`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.9,
    },
    {
      url: `${BaseUrl}/contact`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.3,
    },
    {
      url: `${BaseUrl}/blog`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.7,
    },
    {
      url: `${BaseUrl}/blog`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.4,
    },
    {
      url: `${BaseUrl}/privacy-policy`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.7,
    },
    {
      url: `${BaseUrl}/terms-and-conditions`,
      lastModified: date,
      changefreq: "daily",
      priority: 0.7,
    },
  ];
}
