# Blog posts

One file per post: `<slug>.ts` exporting `post` (type `BlogPost` from `@/lib/blog`).
`src/lib/blog.ts` collects every `.ts` file in this folder at build time, so a new file is all a new
post needs: the post page, blog index, `/sitemap.xml` and `/sitemap-page` pick it up.

The six original posts stay in `src/lib/blog.ts`. Posts here supply their own `faqs` array (10+),
which feeds the visible FAQ block and the page's single FAQPage JSON-LD.
