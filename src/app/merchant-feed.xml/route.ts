/**
 * Google Merchant Center feed (RSS 2.0 + g: namespace), built from the same
 * product data and price constants as the product pages, so feed == page:
 * title = the page H1, link = the canonical product URL (no trailing slash),
 * price = the per-sheet "Starting from" price the order box and the Offer
 * JSON-LD show (never a pack total), shipping = /shipping-policy (free, GB,
 * handling + transit from src/lib/order.ts). Not linked from the sitemap.
 */
import { PRODUCTS } from "@/lib/products";
import { SITE_URL, SITE_NAME, FROM_PRICE_SCHEMA, PRICE_CURRENCY } from "@/lib/constants";
import { HANDLING_DAYS, TRANSIT_DAYS, PACK_QTY, SHIP_COUNTRIES } from "@/lib/order";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** Public image URL with each path segment percent-encoded (filenames contain spaces). */
const imageUrl = (path: string) => `${SITE_URL}${path.split("/").map(encodeURIComponent).join("/")}`;

/** Google taxonomy: 3956 = Food Wraps > Waxed Paper, 3110 = Food Wraps. */
const category = (slug: string) => (/wax/.test(slug) ? "3956" : "3110");

const DELIVERY = `Starting from £${FROM_PRICE_SCHEMA} per sheet, minimum order (MOQ) ${PACK_QTY} sheets. Free tracked delivery to any UK address.`;

export function GET() {
  const shipping = SHIP_COUNTRIES.map(
    (c) =>
      `<g:shipping><g:country>${c.code}</g:country><g:service>Free tracked delivery</g:service><g:price>0.00 ${PRICE_CURRENCY}</g:price>` +
      `<g:min_handling_time>${HANDLING_DAYS[0]}</g:min_handling_time><g:max_handling_time>${HANDLING_DAYS[1]}</g:max_handling_time>` +
      `<g:min_transit_time>${TRANSIT_DAYS[0]}</g:min_transit_time><g:max_transit_time>${TRANSIT_DAYS[1]}</g:max_transit_time></g:shipping>`,
  ).join("");

  const items = PRODUCTS.map((p) => {
    const images = (p.images.length ? p.images : [p.image]).map(imageUrl);
    const extra = images
      .slice(1, 10)
      .map((u) => `\n      <g:additional_image_link>${esc(u)}</g:additional_image_link>`)
      .join("");
    return `
    <item>
      <g:id>TWPUK-${esc(p.slug)}</g:id>
      <g:title>${esc(p.h1)}</g:title>
      <g:description>${esc(`${p.intro} ${DELIVERY}`)}</g:description>
      <g:link>${SITE_URL}/${esc(p.slug)}</g:link>
      <g:image_link>${esc(images[0])}</g:image_link>${extra}
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${FROM_PRICE_SCHEMA} ${PRICE_CURRENCY}</g:price>
      <g:brand>${esc(SITE_NAME)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>Food Wrapping Paper &gt; ${esc(p.title)}</g:product_type>
      <g:google_product_category>${category(p.slug)}</g:google_product_category>
      ${shipping}
    </item>`;
  }).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${esc(`Custom wax and greaseproof food papers for UK businesses. ${DELIVERY}`)}</description>${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600",
      "x-robots-tag": "noindex",
    },
  });
}
