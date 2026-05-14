import { getLiveStory, useStoryblokApi } from '@storyblok/astro';
import type { ISbStoryData } from '@storyblok/astro';
import type { AstroGlobal } from 'astro';

export type UpdatesLang = 'en' | 'es';

export function updatesStartsWith(lang: UpdatesLang): string {
  return lang === 'es' ? 'es/latest-updates/' : 'en/latest-updates/';
}

export function isStoryblokPreview(Astro: Readonly<AstroGlobal>): boolean {
  return (
    Astro.url.searchParams.has('_storyblok') ||
    Astro.url.searchParams.has('_storyblok_tk')
  );
}

export function storyblokVersion(Astro: Readonly<AstroGlobal>): 'draft' | 'published' {
  return isStoryblokPreview(Astro) ? 'draft' : 'published';
}

export async function fetchUpdateStories(
  lang: UpdatesLang,
  version: 'draft' | 'published'
): Promise<ISbStoryData[]> {
  const api = useStoryblokApi();
  const { data } = await api.get('cdn/stories', {
    version,
    starts_with: updatesStartsWith(lang),
    sort_by: 'first_published_at:desc',
    per_page: 100,
  });
  const stories = data.stories ?? [];
  return stories.filter(
    (s) => s.content && (s.content as { component?: string }).component === 'update_article'
  );
}

export async function fetchUpdateStoryBySlug(
  Astro: Readonly<AstroGlobal>,
  lang: UpdatesLang,
  slug: string
): Promise<ISbStoryData | null> {
  const live = await getLiveStory(Astro);
  if (live && live.content?.component === 'update_article') {
    return live;
  }

  const version = storyblokVersion(Astro);
  const path = `${updatesStartsWith(lang).replace(/\/$/, '')}/${slug}`;

  try {
    const api = useStoryblokApi();
    const { data } = await api.get(`cdn/stories/${path}`, { version });
    return data.story ?? null;
  } catch {
    return null;
  }
}
