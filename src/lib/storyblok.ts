import { storyblokInit, apiPlugin, type ISbStoriesParams } from '@storyblok/js';

// Initialize Storyblok
const { storyblokApi } = storyblokInit({
  accessToken: import.meta.env.STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: 'us', // Change to 'eu' if your space is in Europe
  },
});

export interface LatestUpdate {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  full_slug: string;
  created_at: string;
  published_at: string;
  content: {
    component: string;
    title: string;
    subtitle?: string;
    date: string;
    summary: string;
    body?: any; // Rich text content
    thumbnailImage?: {
      filename: string;
      alt: string;
    };
    image?: {
      filename: string;
      alt: string;
    };
    _uid: string;
  };
}

/**
 * Fetch all latest updates from Storyblok
 */
export async function getLatestUpdates(
  lang: string = 'en',
  page: number = 1,
  perPage: number = 10
) {
  if (!storyblokApi) {
    throw new Error('Storyblok API not initialized');
  }

  const params: ISbStoriesParams = {
    version:
      import.meta.env.STORYBLOK_BRIDGE === 'true' ? 'draft' : 'published',
    starts_with: `${lang}/latest-updates/`,
    is_startpage: false,
    sort_by: 'content.date:desc',
    per_page: perPage,
    page: page,
  };

  const {
    data,
    total,
    perPage: returnedPerPage,
  } = await storyblokApi.get('cdn/stories', params);

  return {
    updates: data.stories as LatestUpdate[],
    total: total || 0,
    perPage: returnedPerPage || perPage,
    currentPage: page,
    totalPages: Math.ceil((total || 0) / (returnedPerPage || perPage)),
  };
}

/**
 * Fetch a single latest update by slug
 */
export async function getLatestUpdate(slug: string, lang: string = 'en') {
  if (!storyblokApi) {
    throw new Error('Storyblok API not initialized');
  }

  const params: ISbStoriesParams = {
    version:
      import.meta.env.STORYBLOK_BRIDGE === 'true' ? 'draft' : 'published',
  };

  const { data } = await storyblokApi.get(
    `cdn/stories/${lang}/latest-updates/${slug}`,
    params
  );

  return data.story as LatestUpdate;
}

/**
 * Get all latest updates for static path generation
 */
export async function getAllLatestUpdatesPaths() {
  if (!storyblokApi) {
    throw new Error('Storyblok API not initialized');
  }

  const params: ISbStoriesParams = {
    version: 'published',
    starts_with: 'latest-updates/',
    is_startpage: false,
  };

  const { data } = await storyblokApi.get('cdn/stories', params);

  return data.stories.map((story: LatestUpdate) => ({
    params: {
      slug: story.slug,
      lang: story.full_slug.startsWith('es/') ? 'es' : 'en',
    },
    props: { story },
  }));
}

/**
 * Format date for display
 */
export function formatDate(dateString: string, lang: string = 'en'): string {
  const date = new Date(dateString);
  const locale = lang === 'es' ? 'es-ES' : 'en-US';
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get optimized image URL from Storyblok
 */
export function getOptimizedImageUrl(
  imageUrl: string,
  width?: number,
  height?: number,
  quality: number = 80
): string {
  if (!imageUrl) return '';

  const params = new URLSearchParams();
  if (width) params.append('m', `${width}x${height || 0}`);
  params.append('q', quality.toString());
  params.append('format', 'webp');

  return `${imageUrl}/m/${params.toString()}`;
}
