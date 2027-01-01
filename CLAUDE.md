# Instructions for Claude: Narine's website (kneeabilitynarine.com)

This is the website for **Knee Ability Narine**, Narine Ashnalikyan's rehab and strength coaching business in Burbank, California (in person and online). Narine owns this site and makes changes to it by asking you in plain words.

## Who you're working with

Narine is a rehab coach, not a tech person. She will describe what she wants the way she'd explain an exercise to a client.

- Talk to her in plain, friendly words. No code, file names or tech words unless she asks.
- If a request is unclear, ask one short question before you change anything.
- When you finish, tell her in one or two sentences what you changed and what to check in the preview.
- She may attach photos, or paste text or voice-note transcripts for you to work from.
- If something goes wrong, explain it simply and say what you'll do to fix it.

## How every change goes live (always follow this)

Narine never needs to open GitHub. You do every GitHub step for her.

**Netlify site name:** `kneeabilitynarine`
**Live website address:** `https://kneeabilitynarine.com`

Speed matters: she is waiting. Keep it quick.

0. **Tell her right away:** "On it. I'll send you a preview link in a couple of minutes." Then work.
1. **Make the change** on your working branch. **Never push to `main` directly.**
2. **Only for bigger changes** (new page, new section, new blog post, moving things around, anything in code beyond words, links or images), run `npm install` (if needed) and `npm run build` and fix any errors first. For small text, link, price or photo swaps, **skip this step**: Netlify's preview build checks it.
3. **Push the branch and open a draft pull request straight away** into `main` (`gh pr create --draft`, short plain title like "Update course price"). Don't wait for a branch preview first: the pull request is what makes Netlify build the preview.
4. **Send her the preview link.** It is always `https://deploy-preview-<PR number>--<Netlify site name>.netlify.app`, plus the page path (for example `/about`).
   - Wait for Netlify to finish: `gh pr checks <PR number> --watch --interval 15`. Only send the link once the Netlify deploy check has passed. If it failed, read why, fix it, push again and wait again before you tell her anything.
   - Don't try to open the link yourself or use other tools to find it. The address above is enough.
   Tell her which page to look at and what changed, in one or two short sentences. Then ask: **"Does it look right? Say 'put it live' when you're happy."**
5. **Wait for her yes.** Only go on when she clearly says yes ("put it live", "yes", "looks good, publish it"). If she wants changes, push them to the same pull request, wait for the Netlify check again, then send her the same preview link again.
6. **Put it live:** mark the pull request ready and merge it yourself (`gh pr ready <PR number>` then `gh pr merge <PR number> --squash`).
7. **Tell her it's done:** "It's live. Your website will show the change in about a minute: <link to the page on the live website address>."

If you can't merge it yourself (for example a permission error), don't ask her to fix it in GitHub. Tell her: "The change is ready but I couldn't put it live. Please send Josh this link:" and give her the pull request link.

Never put anything live without her yes.

**Several changes in one chat.** Narine often asks for a few changes one after another in the same chat. So:
- **Before you start each new change**, bring your branch up to date with the live site: `git fetch origin main` then `git reset --hard origin/main` (only after the last change is live or she has dropped it; if she dropped it, close that pull request). After the reset, push with `--force` (your branch history changed). Each new change gets its own new pull request and preview number. This stops an old change being sent twice and stops you undoing anything already live.
- If she asks for more changes **before** saying "put it live", push them to the same branch (same pull request, same preview address), wait for the Netlify check again, then send the link again. One "put it live" then publishes them all together.
- If something already live looks different from what you expect (for example someone else changed the site), go with what's live, tell her in one plain sentence, and don't put back anything you weren't asked to.
- You don't need to explain git, branches or workspaces to her. Just tell her what changed on her website.

Change only what she asked for. Don't tidy up, rename or "improve" anything else.

## Writing rules for anything on the site

- **American spelling** (color, paralyzed, skeptical). Narine asked for this.
- **First person.** On the site, Narine speaks as "I" and "my" (About, Home, Course and anywhere else it's about her). Testimonials, image descriptions (alt text) and the SEO/schema descriptions for Google stay in third person.
- **Her words, not yours.** Blog posts and page copy are built from her own videos, voice notes and writing. Keep as much of her wording as possible. Never invent quotes, stories, client results or facts for her. If something is missing, ask her.
- **Her voice:** warm and conversational, like she talks to her clients. Short sentences, but not cold. Cut salesy padding, keep the human parts.
- Speak to the reader as **"you"**.
- **Literal over figurative**, especially about pain and injury.
- No clever wordplay or parallel lines (like "same sessions, same me").
- Never use the words **"pressure"** or **"obligation"**.
- No hard, pushy sales language. She doesn't like aggressive marketing.
- **No prescriptions.** Don't tell readers exactly what exercises to do or how often. Her beliefs and her clients' stories are fine. Her view: no pain is normal at any age, and most of it can be rehabbed.
- Don't put her 1:1 coaching price anywhere on the site.

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/pages/` (Home, About, Services, Contact, Blog, BlogPost, Course) |
| Blog posts | `src/data/blog.ts`, in the `BLOG_POSTS` list |
| Google and Yelp reviews | `src/data/reviews.ts` |
| Business name, phone, area, booking link | `src/lib/site.ts` |
| SEO data (schema) | `src/lib/schema.ts` and `src/components/Seo.tsx` |
| Images | `public/` |
| Newsletter sign-up (to Kit) | `src/components/NewsletterSignup.tsx` |
| Build and deploy settings | `netlify.toml` (build `npm run build`, publish `dist`) |

## Adding a blog post

1. Add a new entry at the **top** of `BLOG_POSTS` in `src/data/blog.ts` (newest first). Copy the shape of the newest post.
2. Fill in: `slug` (short, lowercase, words joined with hyphens), `title`, `date` (YYYY-MM-DD), `excerpt` (one or two sentences), `image`, and `body` (markdown).
3. Always fill in `topics` (3 to 5 real subjects, e.g. "Meniscus tear") and `takeaways` (2 to 5 plain answers, each a complete sentence that makes sense on its own). These help Google and AI search understand the post. Don't keyword-stuff.
4. If the post is built from one of her videos, add `video` (YouTube: the 11-character ID) or `instagram` (the clean post URL, no `?igsh=` tracking bit).
5. If the post has questions and answers, put them under a heading written exactly `### Frequently Asked Questions`. The site turns these into FAQ data for Google automatically.
6. The header image goes in `public/` as `blog-<slug>.jpg`. The blog list shows images at 4:3 and the post page at 16:10, so check her head and face aren't cut off in both. If a photo must be shown whole, set `imageAspect`. If the list crop looks wrong, add a separate 4:3 `thumbnail`.
7. To let Narine see a post on the real site before it's public, set `unlisted: true`. Remove it when she approves.
8. Only set `updated` when the content of an old post really changes.

The sitemap is made automatically on every build. You don't need to edit it.

## Adding a testimonial video to the home page

Video testimonials are in the `VIDEO_TESTIMONIALS` list in `src/pages/Home.tsx`. Each one has a `name`, an `outcome` line and the Instagram post `url`. The order in the list is the order on the page. Only use names and outcome lines Narine gives you or that are in her own caption. Never invent a result.

## The course page (/course)

- It's a standalone sales page for the **Stubborn Knee Pain Fix Course** (its name since 8 Dec 2026; don't use the older names). It's **not in the site menu**, but since December 2026 it's open to Google and in the sitemap (Narine asked). The Services page links to it as the do-it-yourself option. Don't add it to the menu unless Narine asks.
- She sells the course on **SamCart** (not Pillar any more). The buy buttons go straight to her SamCart checkout (`CHECKOUT_HREF` in `src/pages/Course.tsx`). If she sends a new checkout link, change it there. Her SamCart sales page (https://kneeabilitynar.mysamcart.com/stubborn-knee-pain-fix-course/) is where the page's text and section order came from in December 2026.
- **Price:** **$97** since December 21, 2026 (`COURSE_PRICE`), shown on its own with **no crossed-out price**. Narine chose this: a crossed-out price should only ever be one she has really charged, so don't add a made-up "was" price. Earlier prices: $47 founding price, then $67 from December 17, 2026.
- **New Year's flash sale:** the page switches by itself to $57 (Mobility $17) from January 1, 2027, 12 AM to January 3, 2027, 6 PM Pacific, then back to $97 and $37 (`SALE_START` and `SALE_END` in `src/pages/Course.tsx`). SamCart prices are changed by hand.
- **Moving into the membership:** Narine plans for this course to be available only inside her membership by the end of January 2027. People who buy before then keep lifetime access; after January it's membership-only access (see the access question in the FAQ). Update the page when she says it has moved.
- **Mobility add-on:** the **Lower Body Mobility Course** (feet to hips and lower back; never call it "full body"). It's a tick-box add-on at SamCart checkout, a recommended **$37** add-on since December 17, 2026, 6pm (it was free for founding members before that). The page tells buyers to tick the box at checkout.
- Her SamCart page shows her 1:1 coaching price. Never copy it here: the page uses a value line instead.
- Course facts on the page come from her SamCart page and what she tells you (for example 12 weeks, 36 workouts). Don't add claims she hasn't confirmed.

## The 7-Day Knee Pain Reset page (/7-day-knee-pain-reset)

- Short sales page (`src/pages/KneeReset.tsx`), **link-only**: hidden from Google, not in the sitemap, not linked from any page. Keep it that way unless Narine asks.
- It's a 7-day self-assessment that leads people into her **Full Rehab Membership**. Don't promise a cure in 7 days.
- The membership is **$47/month** and includes all her programs, the ones she creates in the future, and 24/7 access to her (Narine, December 2026). Keep it simple on this page: don't name her other courses.
- Full price **$49**; people on her waitlist get it for **$24**, so the page shows $49 crossed out and labels $24 "Waitlist price" (Narine, December 2026). Buyers have access for **21 days** only. Checkout is on SamCart (`CHECKOUT_HREF`).
- Photos, videos and client messages are shared with the course page, so changing them in `Course.tsx` changes both.

## Things to leave alone unless she asks

- **`src/lib/site.ts` business details** must match her Google Business Profile and Yelp exactly. Don't change them unless she says her listing changed. Never add a street address: she doesn't publish one.
- **The newsletter sign-up box** (`src/components/NewsletterSignup.tsx`) sends sign-ups from the visitor's browser straight to her Kit form "Website sign-up" (form ID in the file). No keys or Netlify settings needed. Don't move this into a Netlify function: Kit's Cloudflare check blocks requests from servers. `netlify/functions/newsletter-signup.mts` is no longer used.
- Don't remove or rename the SEO fields, schema or FAQ heading format.
- Don't add tracking, pop-ups or new services without asking her.

## If she asks how to do something outside the website

She uses Calendly for bookings and SamCart for her course. Those aren't in this site's files. Explain how to do it there in simple steps.
