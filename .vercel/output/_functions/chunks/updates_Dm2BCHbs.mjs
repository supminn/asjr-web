import { l as lj, i as ij } from './page-ssr_BEpyoz7i.mjs';

function updatesStartsWith(lang) {
  return lang === "es" ? "es/latest-updates/" : "en/latest-updates/";
}
function isStoryblokPreview(Astro) {
  return Astro.url.searchParams.has("_storyblok") || Astro.url.searchParams.has("_storyblok_tk");
}
function storyblokVersion(Astro) {
  return isStoryblokPreview(Astro) ? "draft" : "published";
}
async function fetchUpdateStories(lang, version) {
  const api = ij();
  const { data } = await api.get("cdn/stories", {
    version,
    starts_with: updatesStartsWith(lang),
    sort_by: "first_published_at:desc",
    per_page: 100
  });
  const stories = data.stories ?? [];
  return stories.filter(
    (s) => s.content && s.content.component === "update_article"
  );
}
async function fetchUpdateStoryBySlug(Astro, lang, slug) {
  const live = await lj(Astro);
  if (live && live.content?.component === "update_article") {
    return live;
  }
  const version = storyblokVersion(Astro);
  const path = `${updatesStartsWith(lang).replace(/\/$/, "")}/${slug}`;
  try {
    const api = ij();
    const { data } = await api.get(`cdn/stories/${path}`, { version });
    return data.story ?? null;
  } catch {
    return null;
  }
}

export { fetchUpdateStories as a, fetchUpdateStoryBySlug as f, storyblokVersion as s };
