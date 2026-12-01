export interface BlogPost {
  slug: string;
  metaTitle: string;
  metaDesc: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  content: string;
  /** New posts carry their own FAQs (10+): the visible block and the page's FAQPage node are built from this. */
  faqs?: { q: string; a: string }[];
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    interface Require {
      context(dir: string, deep: boolean, filter: RegExp): { keys(): string[]; (id: string): { post: BlogPost } };
    }
  }
}

// Every src/data/posts/<slug>.ts exports `post`; the bundler collects them at build time.
const postFiles = require.context("../data/posts", false, /\.ts$/);
const NEW_POSTS: BlogPost[] = Array.from(new Set(postFiles.keys().map((k) => k.replace(/^.*\//, ""))))
  .map((f) => postFiles("./" + f).post)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const ORIGINAL_POSTS: BlogPost[] = [
  {
    slug: "what-is-custom-wax-paper-used-for",
    metaTitle: "What Is Custom Wax Paper Used For",
    metaDesc: "Discover the many uses of custom wax paper in UK food businesses — from wrapping sandwiches to lining bakery trays and branded deli service.",
    title: "What Is Custom Wax Paper Used For",
    date: "2026-03-10",
    readTime: "5 min read",
    excerpt: "Custom wax paper is one of the most adaptable materials in food service packaging. Here is a straightforward breakdown of how UK food businesses use it every day.",
    image: "/images/freezer-paper/Custom Freezer Paper-TCB-1.png",
    imageAlt: "Custom wax paper used in food business UK",
    content: `
## What Makes Wax Paper Different?

Wax paper has a thin coating of paraffin or food-grade wax applied to one or both sides. This coating makes the paper resistant to grease, moisture, and light liquids — without making it airtight. That combination makes it ideal for food wrapping where you want protection without trapping steam.

Unlike plastic wrap, wax paper is semi-breathable. Unlike foil, it is flexible and lightweight. It sits in a useful middle ground for everyday food service.

## Main Uses in UK Food Businesses

### Sandwich and Wrap Packaging

Cafés and deli counters across the UK use wax paper to wrap sandwiches, baguettes, and wraps. It is easy to fold, holds its shape during service, and prevents grease from soaking through to customers' hands.

Custom printed versions carry your café name or logo — turning every sandwich into a small piece of branding.

### Burger Wrapping

Burger bars and takeaways use wax paper squares or sheets to wrap burgers before serving. Wax paper holds the burger together during the handover from kitchen to customer, keeps heat in, and prevents grease from making packaging soggy.

Restaurant-printed [custom burger paper](/custom-burger-paper) has become a standard presentation tool for independent burger businesses.

### Deli Counter Lining and Wrapping

Delis use wax paper in two ways — as interleaved sheets between sliced meats and cheeses to prevent sticking, and as wrapping material at the counter. Printed [deli paper for counter service](/deli-paper) with the shop name reinforces the local, artisan feel that many deli customers value.

### Bakery Tray and Basket Lining

Bakeries line trays, baskets, and boards with greaseproof or wax paper to prevent sticking and make service cleaner. Some bakeries use [custom bakery paper](/bakery-wrapping-paper) with their branding to add a premium feel to their counter display.

### Cheese and Charcuterie Wrapping

Specialist cheese wrapping paper uses a two-ply construction — an outer waxed layer and an inner breathable layer — to allow cheese to breathe while retaining moisture. This keeps artisan cheeses in better condition than plastic wrap.

### Fish and Chip Shops

Fish and chip shops in the UK have used greaseproof and wax paper for generations. [Printed greaseproof paper](/printed-greaseproof-paper) with the shop name remains a popular branding choice and gives the classic chip shop a more professional look.

## Is Custom Wax Paper Worth It?

For food businesses that serve repeat customers, custom printed wax paper is one of the most cost-effective forms of branding. The per-sheet cost is low, and every customer interaction with your food involves the paper.

It also signals quality. Plain white paper says nothing. Paper with your logo, your colours, and your brand name says you care about the details — which is exactly what food businesses want to communicate.

## Summary

Custom wax paper is used for sandwich wrapping, burger packaging, deli service, bakery lining, cheese wrapping, and fish and chip packaging. It is food-safe, grease-resistant, and available with full custom printing at low minimum quantities.

If you are looking to brand your food wrapping, [get a free quote](/get-quote) from The Wax Papers and we will come back within 24 hours.

## Frequently Asked Questions

**Is wax paper safe for direct food contact?**
Yes. Food-grade wax paper uses food-safe coatings and complies with UK and EU food safety standards.

**Can wax paper go in the microwave?**
Standard wax paper is not suitable for microwave use. Parchment paper is the preferred option for microwave or oven applications.

**How is custom wax paper printed?**
Most custom wax paper uses flexographic printing — a process that applies food-safe inks directly onto the paper surface before the wax coating is applied.
    `,
  },
  {
    slug: "wax-paper-vs-greaseproof-paper",
    metaTitle: "Wax Paper vs Greaseproof Paper",
    metaDesc: "What is the difference between wax paper and greaseproof paper? Find out which type is best for your UK food business — bakeries, delis, restaurants, and more.",
    title: "Wax Paper vs Greaseproof Paper: What's the Difference?",
    date: "2026-03-17",
    readTime: "6 min read",
    excerpt: "Wax paper and greaseproof paper are often used interchangeably, but they are different products with different strengths. Here is how to choose the right one.",
    image: "/images/greaseproof-paper/Custom Greaseproof Paper -TCB-1.png",
    imageAlt: "Wax paper vs greaseproof paper comparison UK",
    content: `
## The Short Answer

Wax paper has a wax coating that makes it grease and moisture resistant. Greaseproof paper achieves its grease resistance through a dense paper structure — no coating required. Both are food-safe, but they suit different applications.

## What Is Wax Paper?

Wax paper is a paper product coated on one or both sides with a thin layer of food-grade wax (usually paraffin or soy-based). The coating creates a barrier against grease, moisture, and light liquids.

**Advantages of wax paper:**
- Stronger moisture and grease resistance
- Suitable for wet or very greasy foods
- Available in a wide range of weights and formats
- Excellent base for full-colour printing

**Limitations:**
- Not suitable for oven use (wax melts at high temperatures)
- Not recyclable in standard kerbside collections
- Slightly more expensive than uncoated greaseproof

## What Is Greaseproof Paper?

[Greaseproof paper for food service](/greaseproof-paper) is made from a densely calendered paper that resists grease through its structure rather than a coating. The fibres are pressed tightly together during manufacture, leaving very little space for grease molecules to pass through.

**Advantages of greaseproof paper:**
- Oven-safe at moderate temperatures
- Generally recyclable (uncoated versions)
- Slightly more economical
- Widely used in bakeries and fish and chip shops

**Limitations:**
- Less effective against very wet or greasy foods compared to wax paper
- Less moisture resistance than wax-coated paper

## Side-by-Side Comparison

| Property | Wax Paper | Greaseproof Paper |
|---|---|---|
| Grease resistance | Very high | High |
| Moisture resistance | Very high | Moderate |
| Oven safe | No | Yes (moderate temps) |
| Recyclable | No | Yes (uncoated) |
| Custom printing | Excellent | Excellent |
| Typical uses | Burgers, deli, wet food | Baking, fish & chips, deli |

## Which Should You Choose?

**Choose wax paper if:** You are wrapping burgers, sandwiches with wet fillings, deli meats, or any food with significant grease or moisture. Wax paper handles the toughest food service conditions.

**Choose greaseproof if:** You run a bakery, fish and chip shop, or need paper that can go into moderate oven temperatures. [Printed greaseproof paper](/printed-greaseproof-paper) is the classic choice for these businesses.

**For branding:** Both print extremely well. The choice comes down to the food you are wrapping, not the printing requirements.

## Can You Use Both?

Many food businesses use both — greaseproof for bakery and counter lining, wax paper for burgers and sandwich wrapping. We supply both from the same account, so you can manage your requirements in one place.

## Frequently Asked Questions

**Is greaseproof paper the same as baking paper?**
Often yes. Baking paper is typically greaseproof paper, sometimes with a silicone coating for non-stick properties. The terms are used interchangeably in most UK contexts.

**Which paper is better for the environment?**
Uncoated greaseproof paper is generally recyclable, giving it an environmental advantage over wax-coated paper. We also offer compostable options in both categories.

**Can both types be custom printed?**
Yes. Both wax paper and greaseproof paper can be printed with logos and full-colour designs using food-safe inks.

To discuss which paper type is right for your business, [request a free quote](/get-quote) and our team will advise on the right stock.
    `,
  },
  {
    slug: "best-food-wrapping-paper-for-cafes-and-takeaways",
    metaTitle: "Best Food Wrapping Paper for UK Cafes",
    metaDesc: "Choosing the right food wrapping paper for your café or takeaway in the UK. A practical guide to wax paper, greaseproof paper, and kraft paper options.",
    title: "Best Food Wrapping Paper for Cafes and Takeaways in the UK",
    date: "2026-03-24",
    readTime: "6 min read",
    excerpt: "There is no single best food wrapping paper — it depends on what you are wrapping, your brand, and your budget. This guide covers the main options for UK cafés and takeaways.",
    image: "/images/sandwich-paper/Custom Sandwich Paper-TPB-1.png",
    imageAlt: "Food wrapping paper for cafes and takeaways UK",
    content: `
## Why Wrapping Paper Matters

Food wrapping paper does two jobs: it protects food and it communicates your brand. The right paper keeps food fresh, prevents grease from reaching the customer's hands, and — when printed — tells your customers exactly who made their food.

For UK cafés and takeaways, packaging is often the only branded touchpoint in the customer's home. If you do delivery, the paper a customer unrolls at their kitchen table is your last impression.

## Wax Paper — The Most Versatile Option

[Custom printed wax paper](/custom-wax-paper) is the most popular choice for cafés and takeaways that serve a wide variety of foods. Its grease and moisture resistance handles most food service conditions, and it is available in all standard sizes.

**Best for:** Sandwiches, wraps, baguettes, pastries, doughnuts, fried chicken, fish and chips, burgers.

**Available as:** Sheets, rolls, interleaved deli sheets.

**Custom print:** Excellent. White wax paper is the best base for full-colour logo printing.

## Greaseproof Paper — The Bakery Standard

[Greaseproof paper for food service](/greaseproof-paper) is the traditional choice for UK bakeries and fish and chip shops. It is oven-safe at moderate temperatures and generally recyclable, which appeals to sustainability-conscious businesses.

**Best for:** Baked goods, pastries, fish and chips, basket liners, tray lining.

**Available as:** Sheets, rolls.

**Custom print:** Excellent. [Printed greaseproof paper](/printed-greaseproof-paper) is one of our most popular products.

## Kraft Paper — For Artisan Brands

Natural brown [natural kraft wax paper](/kraft-wax-paper) has a warm, artisan aesthetic that suits farm shops, independent bakeries, and street food businesses that want to signal quality and sustainability.

**Best for:** Bread and loaf wrapping, artisan sandwich wrapping, deli and farm shop use.

**Available as:** Sheets, rolls.

**Custom print:** Logo and design printing on brown kraft — typically in one or two colours.

## What About Sandwich Paper Specifically?

For sandwich shops and cafés, [custom sandwich paper](/custom-sandwich-paper) comes in formats specifically designed for wrapping filled rolls, baguettes, and wraps. Larger sheets wrap baguettes cleanly; smaller squares suit rolls and hot wraps.

The [deli paper for counter service](/deli-paper) format — thinner and more flexible — is popular for interleaving sliced meats at the counter and wrapping lighter sandwiches.

## Questions to Ask When Choosing

1. **How greasy is the food?** High-fat foods like burgers need wax paper. Baked goods can use greaseproof.
2. **Do you need oven compatibility?** If yes, use greaseproof or parchment.
3. **What size portions do you serve?** Different wrap sizes need different sheet dimensions.
4. **Is sustainability important to your brand?** If yes, consider uncoated greaseproof or kraft.
5. **Do you want branding?** Custom printing is available across all paper types.

## Getting the Right Paper for Your Business

The best approach is to request a sample pack before placing a full order. We supply material samples so you can assess weight, texture, and print quality in your own operation.

You can [contact our UK paper team](/contact-us) to talk through your requirements and get a quote.

## Frequently Asked Questions

**Can I get different paper types from the same supplier?**
Yes. We supply wax paper, greaseproof, kraft, and tissue paper from a single account — making ordering easier.

**What paper is best for delivery orders?**
Wax paper holds up better during delivery journeys. If you do delivery, choose wax over plain greaseproof for greasy items.

**How quickly can I receive printed food paper?**
Standard lead time is 7–10 working days from artwork approval.
    `,
  },
  {
    slug: "how-printed-wax-paper-helps-food-brands",
    metaTitle: "How Printed Wax Paper Helps Brands",
    metaDesc: "Find out how custom printed wax paper helps UK food brands build recognition, communicate quality, and turn everyday packaging into a marketing asset.",
    title: "How Printed Wax Paper Helps Brands",
    date: "2026-04-01",
    readTime: "5 min read",
    excerpt: "Printed wax paper is one of the most cost-effective branding tools available to food businesses. Here is why it works and how to get the most from it.",
    image: "/images/wrapping-paper/custom wrapping paper-PBEE-1.png",
    imageAlt: "Printed wax paper helping food brands UK marketing",
    content: `
## Packaging Is Brand Communication

Every piece of packaging that leaves your kitchen or counter is a piece of brand communication. For food businesses, wax paper is often the most intimate contact point between your brand and your customer.

A customer who buys a sandwich, burger, or pastry holds that paper for several minutes. If it is plain white, the opportunity is wasted. If it carries your logo, your colours, and your message, it is quietly doing marketing work.

## What Printed Wax Paper Does for Your Brand

### Creates Consistency

When every serve is wrapped in the same branded paper, your business looks organised and professional. Consistency in packaging signals consistency in quality — which is exactly what food businesses want customers to perceive.

### Generates Organic Social Sharing

Customers photograph food. A well-branded wrap with a striking logo or interesting design gets noticed and shared. [Custom burger paper printed with your logo](/custom-burger-paper) regularly appears in customer social media posts, extending your reach without any paid promotion.

### Works During Delivery

For businesses that do delivery, the moment a customer opens their order at home is a second brand touchpoint. Plain packaging says nothing. Printed paper says your brand cared enough to get the details right.

### Signals Quality at the Counter

At a busy food counter, customers make quick judgements. Branded packaging — even something as simple as your name printed on [greaseproof paper for food service](/greaseproof-paper) — signals that you run a serious food business, not an afterthought.

## What Makes Printed Wax Paper Effective?

The best results come from keeping it simple:

- **One strong logo** that reads clearly at small sizes
- **Your brand colour** on a white or kraft base
- **Legible text** — a website or tagline if space allows
- **Repeat pattern** if you want full coverage across the sheet

Full-colour designs with photography and complex artwork can work well for premium brands, but a clean single-colour logo on kraft paper can be just as effective for an artisan business.

## Cost vs Impact

[Custom printed wax paper](/custom-printed-wax-paper) typically costs a few pence per sheet at standard quantities — far less than paid advertising for a similar number of impressions. At scale, it is one of the lowest-cost forms of branded marketing available to food businesses.

And unlike a social ad that disappears after seconds, a branded wrap is held, handled, and often photographed.

## How to Get Started

1. **Choose your paper type** — wax, greaseproof, or kraft
2. **Prepare your artwork** — PDF, AI, or EPS preferred
3. **Request a free quote** — [request a free quote](/get-quote)
4. **Approve a free digital proof**
5. **Receive your order in 7–10 working days**

## Frequently Asked Questions

**How much does custom printed wax paper cost?**
Cost depends on quantity, number of colours, and paper type. Contact us for a quote — minimum orders start from 250 sheets.

**Can a small food business afford printed wax paper?**
Yes. Low minimums and competitive pricing make custom printing accessible to independent cafés, market traders, and food startups.

**Do I need a professional designer?**
Not necessarily. If you have a vector logo, our team can prepare print-ready artwork. We also offer a design service for businesses without existing brand assets.
    `,
  },
  {
    slug: "burger-wrapping-paper-ideas-for-uk-restaurants",
    metaTitle: "Burger Wrapping Paper Ideas UK",
    metaDesc: "Creative burger wrapping paper ideas for UK restaurants, takeaways, and burger bars. How to use branded burger paper to improve presentation and recognition.",
    title: "Burger Wrapping Paper Ideas UK",
    date: "2026-04-08",
    readTime: "5 min read",
    excerpt: "Burger wrapping paper is one of the highest-impact packaging decisions for a UK burger restaurant. Here are ideas to make yours stand out.",
    image: "/images/burger-paper/burger wrapping paper-PBEE-1.png",
    imageAlt: "Burger wrapping paper ideas UK restaurants",
    content: `
## Why Burger Wrapping Paper Matters

In the UK's competitive burger market, presentation separates the memorable from the forgettable. Burger paper is in customers' hands for every bite — it is the longest-lasting touchpoint in the meal experience. Getting it right is worth the effort.

## Idea 1: Minimal Logo on Kraft

One of the most consistently strong choices for independent burger restaurants is a clean single-colour logo printed on natural [kraft burger paper](/kraft-wax-paper). Brown kraft with a white or black logo signals artisan quality. It photographs beautifully and looks premium without a premium price.

The contrast between the rustic paper and a well-crafted burger is part of the appeal for many independent operators.

## Idea 2: Bold Full-Colour Brand Print

For burger brands with strong visual identities, [full-colour custom burger paper](/custom-burger-paper) creates maximum impact. Your brand colours, typography, and imagery — printed across the full sheet.

This works especially well for chain restaurants and ghost kitchen brands that want to create strong brand recognition across multiple locations.

## Idea 3: Illustrated Pattern

Instead of a single logo, consider a repeat pattern — illustrated ingredients, abstract shapes, or a brand-related motif that tiles across the paper. When the burger is unwrapped, the pattern is revealed and creates a distinct visual moment.

Illustrated patterns are popular with food businesses that want a personality-driven aesthetic rather than a corporate logo feel.

## Idea 4: Seasonal and Limited-Edition Prints

Some burger restaurants order short-run seasonal papers — Christmas designs in December, summer patterns in July. This creates novelty and gives loyal customers something to notice and talk about.

Our [Christmas wax paper](/christmas-wax-paper) is a popular short-run seasonal option.

## Idea 5: Social-Media-Ready Design

If your customers photograph their food, design your burger paper with photography in mind. High contrast, bold text, and a visually interesting design that appears in the background of a burger flat lay — or as the wrap itself in the foreground.

Think about what the paper will look like in a phone photo, not just in your hand.

## Practical Considerations

**Size:** Standard burger paper is 300×300mm, 350×350mm, or 400×400mm. Gourmet and double-stack burgers may need the larger size.

**Paper type:** Wax-coated paper provides the best grease resistance for burgers. [Greaseproof paper for food service](/greaseproof-paper) is a good alternative for lighter burgers.

**Finish:** White gives the cleanest print results. Kraft gives an artisan feel. Both work.

## Getting Your Burger Paper Made

The process is straightforward:

1. Choose your paper size and type
2. Submit your artwork or brief
3. Approve a free digital proof
4. Receive your order in 7–10 working days

[View our custom burger paper options](/custom-burger-paper) to compare stocks, sizes, and print finishes.

## Frequently Asked Questions

**What size burger paper do UK restaurants use?**
350×350mm is the most common size for standard burgers. 400×400mm suits large or double-stack burgers.

**Can I order a small test run of burger paper?**
Yes. Minimum orders start from 250 sheets, which is a practical test quantity for most businesses.

**How quickly can I get burger paper printed?**
Standard turnaround is 7–10 working days from artwork approval.
    `,
  },
  {
    slug: "wholesale-wax-paper-buying-guide",
    metaTitle: "Wholesale Wax Paper Buying Guide",
    metaDesc: "Everything UK food businesses need to know about buying wax paper wholesale — quantities, pricing, paper types, and how to find the right supplier.",
    title: "Wholesale Wax Paper Buying Guide for UK Businesses",
    date: "2026-04-15",
    readTime: "7 min read",
    excerpt: "Buying wax paper in bulk can significantly reduce your packaging costs. This guide covers everything UK food businesses need to know before placing a wholesale order.",
    image: "/images/fry-paper/Custom Fry Paper-TCB-1.png",
    imageAlt: "Wholesale wax paper buying guide UK food businesses",
    content: `
## Who Should Buy Wax Paper Wholesale?

Wholesale wax paper purchasing makes sense for any food business that uses more than a few hundred sheets per week. The larger the volume, the greater the savings per unit. Common wholesale buyers include:

- Restaurant groups and chains
- Food manufacturers and processors
- Catering companies serving events and institutions
- Packaging distributors supplying other food businesses
- Large independent delis, bakeries, and takeaways

For single-site businesses with lower volumes, standard orders (from 250 sheets) may be more appropriate. For businesses approaching 5,000+ sheets per order, wholesale pricing makes a significant difference.

## Key Considerations Before Ordering

### 1. Know Your Usage Volume

Before approaching any supplier, calculate your approximate monthly or quarterly usage. Count how many sheets or rolls you go through in a typical week and multiply up. This tells you the minimum quantity that makes wholesale pricing viable and helps you avoid over-ordering.

### 2. Decide on Printed or Plain

Plain [wholesale wax paper](/wholesale-wax-paper) is less expensive and faster to supply.

[Custom printed wax paper](/custom-printed-wax-paper) in wholesale quantities brings down the per-unit cost significantly compared to smaller runs, but requires an artwork approval stage.

If you are buying wholesale for a branded business, printed wholesale paper is almost always worth the investment at high volumes.

### 3. Choose Your Paper Type

The main options for wholesale food paper are:

- **Wax paper** — most versatile, strong grease resistance, not oven-safe
- **Greaseproof paper** — oven-safe, recyclable, ideal for bakeries and fish and chip shops
- **Kraft paper** — artisan aesthetic, eco credentials, strong
- **Tissue and deli paper** — lightweight, suited to interleaving and light wrapping

Most wholesale buyers stock one primary type and supplement with others as needed. We supply all types from a single account.

### 4. Consider Sheets vs Rolls

[Wax paper sheets for counter wrapping](/wax-paper-sheets) are more convenient for manual wrapping at counters.

[Wax paper rolls for high-volume use](/wax-paper-rolls) are more economical per square metre for busy wrapping stations and production lines.

For large-scale operations, rolls are typically the better choice. For counter-based businesses, sheets or interleaved formats may be more practical.

### 5. Storage Requirements

Wholesale wax paper arrives in case packs or on pallets. You will need sufficient dry storage — ideally away from direct sunlight and moisture. Wax paper has a long shelf life when stored correctly.

## What to Look for in a UK Wholesale Supplier

A reliable wholesale food paper supplier should offer:

- **Consistent quality** — every order should match the last
- **Reliable lead times** — you need to plan your stock levels
- **UK-based supply** — faster shipping, simpler returns, no import complications
- **Trade accounts** — credit terms for regular buyers
- **Dedicated account management** — a contact who knows your requirements

At The Wax Papers, we supply wholesale buyers with dedicated account contacts and consistent production specs to ensure repeat orders match the original exactly.

## Pricing: What to Expect

Wholesale pricing depends on:

- Quantity ordered
- Paper type and weight
- Number of print colours (for custom printed orders)
- Whether the order is a one-off or on a regular schedule

As a general guide, doubling your order quantity typically reduces the per-unit cost by 15–25%. At five times the minimum quantity, savings can be more significant. Contact us with your specific volumes for accurate pricing.

## How to Place a Wholesale Order

1. **Contact us** with your paper type, size, quantity, and whether you need custom printing
2. **Receive a tailored quote** — usually within 24 hours
3. **Approve artwork** (for printed orders)
4. **Confirm the order** — production begins
5. **Receive delivery** — large orders are palletised and delivered to your premises

[Request a wholesale quote](/get-quote) with your volumes and we will price the run.

## Frequently Asked Questions

**What is the minimum quantity for wholesale pricing?**
Wholesale pricing typically applies from 1,000 sheets or 10 rolls. Contact us with your volume for a specific quote.

**Do you offer credit terms for wholesale accounts?**
Yes. Trade accounts with agreed credit terms are available for regular wholesale buyers.

**Can I mix different paper types in a wholesale order?**
Yes. Mixed wholesale orders are available — contact us to discuss the combination you need.

**How do you handle large pallet deliveries?**
Palletised orders are delivered by courier to your premises. We coordinate delivery with you to ensure someone is available to receive the order.

**Can you guarantee consistent supply for repeat wholesale orders?**
Yes. We maintain production specs for wholesale accounts and can schedule regular supply runs.
    `,
  },
];

/** Newest file-based posts first, then the original six in their original order. */
export const BLOG_POSTS: BlogPost[] = [...NEW_POSTS, ...ORIGINAL_POSTS];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}
