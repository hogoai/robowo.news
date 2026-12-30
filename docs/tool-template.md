---
# Directory entry template (tools, companies …) — field values per site come from src/site.config.ts
# Copy to src/content/tools/<tool-id>.md (the file name becomes the URL /<directory.slug>/<tool-id>/).
# URL rules for <tool-id> (checked at build time):
#   - the official brand name, lower-case, words joined by single hyphens: github-copilot, le-chat, hailuo-ai
#   - Chinese tools: the common Latin/pinyin brand name (yuanbao, doubao, kling); put the Chinese name in tags
#   - no category, year, version or company suffix unless the brand itself needs it
#   - must not equal a directory category id (directory.categories in src/site.config.ts)
#     or a reserved word (category, compare, alternatives, page, new, all)
#   - never rename a published tool file: its URL is permanent
# Every field below is shown on the tool page in this order:
#   hero → key takeaways → overview → features → use cases → pricing → pros & cons
#   → getting started → who it's for → FAQ → alternatives → related news → sources
# Rules: facts checked against official pages, no invented ratings or reviews,
# prices with currency and "before tax", English throughout.

name: "Tool name"
tagline: "Short hook under the name, max 90 characters"
description: "One-line pitch, 20–200 characters. Used on cards, in search and in SEO."
website: https://example.com
company: "Company"
country: China                # as shown on the badge
region: china                 # a region id from site.config (regions)
category: chat                # a directory category id from site.config (directory.categories)
subcategory: ai-assistants    # optional; directory.categories[].subcategories in site.config, checked at build
alsoIn: []                    # optional: other category ids whose page also lists this entry (not counted twice)
pricing: freemium             # an id from directory.pricing.options (AI: free | freemium | paid; auto/solar: listed | private | startup)
platforms: [web, ios, android, api]   # ids from directory.platforms.options (AI: platforms; auto: segments; solar: customers)
tags: [Company, Tool name]    # tags also link related news to this tool
updated: 2026-12-04           # date the facts were last checked
founded: "2023"
headquarters: "City, Country"
startingPrice: "Free; Pro $20/month"
openSource: false             # true if open weights or open-source code exist
# logoDomain: example.com     # only if the logo should come from another domain
sponsored: false              # paid listing → "Sponsored" label
# affiliated: true            # own / related product → "Our product" disclosure
# featured: true              # one of six tools on the homepage

bestFor:                      # 3–5 bullets
  - "Who or what it is best for"
features:                     # 6–8 items, one or two sentences each
  - name: "Feature name"
    description: "What it does and why it matters."
useCases:                     # 4–5 items
  - title: "Use case"
    description: "One concrete sentence."
plans:                        # one card per plan, 3–6 plans
  - name: "Free"
    price: "$0"
    notes: ["What's included", "Main limit"]
  - name: "Pro"
    price: "$20/month"
    notes: ["What's included"]
pricingNote: "Currency, tax, yearly discounts, recent price changes."
pros:                         # 3–5
  - "Strength"
cons:                         # 3–4, always honest
  - "Limitation"
gettingStarted:               # 4–5 numbered steps
  - "Step one"
audiences:                    # 3–4 groups
  - name: "Group"
    description: "Why it fits them."
faq:                          # 4–5 questions; also published as FAQPage structured data
  - q: "Is Tool name free?"
    a: "Direct answer with the current prices."
alternatives: [other-tool-id] # ids of other tools in src/content/tools/
sources:                      # pages used to check the facts
  - https://example.com/pricing
---

Overview, 3–4 paragraphs (about 180–220 words):

1. What the tool is, who makes it, where and since when.
2. How it works and its main features or models.
3. What is new (latest model or product change, with month and year).
4. The main caveats and who should choose something else.
