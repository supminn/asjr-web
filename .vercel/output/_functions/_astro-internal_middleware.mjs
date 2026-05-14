import { d as defineMiddleware, s as sequence } from './chunks/index_BgBAOpeK.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_U0Rwc7IZ.mjs';
import './chunks/astro/server_5qf57gCJ.mjs';
import 'clsx';
import 'cookie';

const onRequest$1 = defineMiddleware(async ({ locals, request }, next) => {
  if (request.method === "POST") {
    const url = new URL(request.url);
    const isStoryblokRequest = url.searchParams.has("_storyblok") && url.searchParams.has("_storyblok_c");
    if (isStoryblokRequest) {
      try {
        const requestBody = await request.clone().json();
        if (requestBody && requestBody.is_storyblok_preview) {
          locals._storyblok_preview_data = requestBody;
        }
      } catch (error) {
        console.error("Error reading request body:", error);
      }
    }
  }
  return next();
});

const onRequest = sequence(
	onRequest$1,
	onRequest$1
	
);

export { onRequest };
