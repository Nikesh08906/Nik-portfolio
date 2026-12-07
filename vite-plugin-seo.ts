import { loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import { heroChips, isTodo, profile, seo, socials } from './src/data/content.ts';

/**
 * Everything search engines and link previews read, generated from src/data/content.ts:
 * <title>, description, canonical URL, Open Graph / Twitter tags, JSON-LD (Person),
 * plus sitemap.xml and robots.txt in the build output.
 *
 * The site's public URL comes from `profile.siteUrl`; while that is still TODO, a Vercel build
 * uses the project's production domain (VERCEL_PROJECT_PRODUCTION_URL).
 */
export function seoPlugin(): Plugin {
  let siteUrl = 'http://localhost:4173';
  let urlIsReal = false;

  return {
    name: 'portfolio-seo',
    configResolved(config) {
      const env = loadEnv(config.mode, config.envDir || config.root, '');
      if (!isTodo(profile.siteUrl)) {
        siteUrl = profile.siteUrl;
        urlIsReal = true;
      } else if (env.VERCEL_PROJECT_PRODUCTION_URL) {
        siteUrl = `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
        urlIsReal = true;
      }
      siteUrl = siteUrl.replace(/\/+$/, '');
      if (config.command === 'build' && !urlIsReal) {
        config.logger.warn(
          `\n[seo] profile.siteUrl is still TODO, so links in the preview tags point to ${siteUrl}.` +
            '\n      On Vercel the production domain is used automatically; set siteUrl once you have a custom domain.\n',
        );
      }
    },

    transformIndexHtml() {
      const page = `${siteUrl}/`;
      const image = `${siteUrl}/og.png`;
      const sameAs = socials.map((s) => s.href).filter((href) => !isTodo(href));
      if (!isTodo(profile.sourceUrl)) sameAs.push(profile.sourceUrl);

      const person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.title,
        description: profile.heroLine,
        url: page,
        image,
        sameAs,
        knowsAbout: heroChips,
        address: { '@type': 'PostalAddress', addressCountry: profile.country },
      };

      const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({
        tag: 'meta',
        attrs,
        injectTo: 'head',
      });
      const prop = (property: string, content: string) => meta({ property, content });
      const name = (n: string, content: string) => meta({ name: n, content });

      return [
        { tag: 'title', children: seo.title, injectTo: 'head' },
        name('description', seo.description),
        { tag: 'link', attrs: { rel: 'canonical', href: page }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }, injectTo: 'head' },
        prop('og:type', 'website'),
        prop('og:site_name', profile.name),
        prop('og:locale', seo.locale),
        prop('og:url', page),
        prop('og:title', seo.title),
        prop('og:description', profile.heroLine),
        prop('og:image', image),
        prop('og:image:type', 'image/png'),
        prop('og:image:width', '1200'),
        prop('og:image:height', '630'),
        prop('og:image:alt', seo.ogImageAlt),
        name('twitter:card', 'summary_large_image'),
        name('twitter:title', seo.title),
        name('twitter:description', profile.heroLine),
        name('twitter:image', image),
        name('twitter:image:alt', seo.ogImageAlt),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          // a data block, never executed, so the CSP's script-src does not apply to it
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ];
    },

    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n` +
          '</urlset>\n',
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}
