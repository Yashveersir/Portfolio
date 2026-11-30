import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'OAI-SearchBot',
          'GPTBot',
          'Claude-SearchBot',
          'ClaudeBot',
          'PerplexityBot',
          'Applebot',
          'Applebot-Extended',
          'CCBot',
          'cohere-ai',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://yashveersingh.xyz/sitemap.xml',
    host: 'https://yashveersingh.xyz',
  };
}
