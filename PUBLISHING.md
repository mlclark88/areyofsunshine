# Publishing articles

## Write and publish

1. Go to https://app.pagescms.org and open **mlclark88/areyofsunshine** on **main**.
2. Select **Articles**, then **New Article**.
3. Fill in the title, a URL slug (lowercase words joined by hyphens, like `dog-friendly-cape-cod`), the short excerpt and the category.
4. Add a cover image and its alt text. Upload photos straight from the image picker; they're saved to `images/uploads/`.
5. Write the article in the **Article** box. Insert photos with the image button. To caption a photo, put an italic line directly under it, or type `/` and pick **Photo with caption**.
6. Leave **Published** off and click **Save** to keep it as a draft. Turn **Published** on and click **Save** to put it live.

Each save is a commit to `main`. GitHub Pages rebuilds the site in about one to two minutes, and a published article appears at `areyofsunshine.com/blog/<slug>/`.

Turn on **Travel guide** to also list an article on the Travel Guides page. It stays on the Blog too.

## Good to know

- **Drafts stay off the site.** Jekyll skips any article with Published off, so drafts never get a page, never show in listings and never go in the sitemap. The Markdown file is still visible in the GitHub repository, because the repository is public.
- **Don't change a slug after publishing.** The URL comes from the slug, so changing it breaks old links.
- **Keep photos around 2000px wide.** Phone photos straight off the camera are often 4000px+ and several MB. Export or resize to about 2000px wide (JPEG, under ~500 KB) before uploading so pages load fast. The site already lazy-loads every photo below the fold.
- **SEO title and description are optional.** Leave them blank and the site uses the article title and short excerpt.
- **Categories:** to add or rename one, update the list in `.pages.yml` (CMS dropdown) and in `_config.yml` under `article_categories` (filter order on the site).

## How it's built

| Path | What it is |
| --- | --- |
| `index.html` | The homepage, served as-is |
| `_articles/` | One Markdown file per article (written by Pages CMS) |
| `blog/index.html` | Blog page: all published articles, filters, pagination |
| `travel-guides/index.html` | Travel Guides page: articles marked as travel guides |
| `_layouts/`, `_includes/` | Page templates, the SEO head and article cards |
| `assets/css/site.css`, `assets/js/blog.js` | Blog styles and the filter, pagination and caption script |
| `.pages.yml` | Pages CMS configuration |
| `_config.yml` | Jekyll settings: URLs, categories, sitemap and feed |

Generated automatically: `/sitemap.xml`, `/robots.txt` and `/blog/feed.xml`.
