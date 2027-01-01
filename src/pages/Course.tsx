import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Dumbbell,
  ClipboardList,
  Users,
  Award,
  MapPin,
  Play,
  Instagram,
  X,
  Star,
  Baby,
  Pill,
  Wallet,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reviews from "../components/Reviews";
import { GOOGLE } from "../data/reviews";
import Seo from "../components/Seo";
import { graph, localBusinessSchema, personSchema } from "../lib/schema";

/* ─────────────────────────────────────────────────────────────────────────
   COURSE SALES PAGE: Stubborn Knee Pain Fix Course. Notes updated 8 Dec 2026.

   Names: "Stubborn Knee Pain Fix Course" since 8 Dec 2026 (earlier names,
   don't use: "Back to Sports Knee Rehab Program", "Knee Ability Rehab
   Program").

   Sold on SamCart (no longer Pillar). Buttons go straight to the SamCart
   checkout (CHECKOUT_HREF). Her SamCart sales page is
   https://kneeabilitynar.mysamcart.com/stubborn-knee-pain-fix-course/ and
   this page's text and section order were taken from it (8 Dec 2026), in
   this site's look.

   Price: COURSE_PRICE, $97 since 21 Dec 2026, shown on its own with NO
   crossed-out price (Narine's choice: a "was" price must be one she really
   charged). Earlier: $47 founding price until Dec 17, 2026, then $67.

   Mobility add-on: the "Lower Body Mobility Course" (feet to hips and lower
   back, NOT full body). It's a tick-box add-on at SamCart checkout. Free for
   founding members until Dec 17, 2026, 6pm, then a recommended $37 add-on.

   Her 1:1 price is on her SamCart page but must NOT be shown here; the
   FOUNDING_VALUE line is used instead.

   Not in the site menu, but open to Google and in sitemap.xml since
   December 2026, when Narine asked for it to be findable. The Services page
   links here as the do-it-yourself option.

   No guarantee or refund terms are claimed: they're unconfirmed.
   ───────────────────────────────────────────────────────────────────────── */

const COURSE_NAME = "Stubborn Knee Pain Fix Course";
const COURSE_PRICE = "$97";

/* ─── NEW YEAR'S FLASH SALE (Narine, Dec 2026) ──────────────────────────
   The page switches to the sale prices and back by itself. The saved page
   keeps the regular prices; the visitor's browser swaps them during the
   sale. SamCart prices are changed by hand at the same times.
   To preview before the sale, add ?sale to a Netlify preview address (it
   does nothing on the live site). Safe to delete after January 3, 2027. */
const SALE_START = Date.parse("2027-01-01T00:00:00-08:00");
const SALE_END = Date.parse("2027-01-03T18:00:00-08:00");
const SALE_COURSE_PRICE = "$57";
const SALE_MOBILITY_PRICE = "$17";
const SALE_NOTE = "New Year's flash sale. Ends Sunday, January 3 at 6 PM PST.";

function useOnSale() {
  const [onSale, setOnSale] = useState(false);
  useEffect(() => {
    const previewing =
      window.location.hostname.endsWith(".netlify.app") && new URLSearchParams(window.location.search).has("sale");
    const check = () => {
      const now = Date.now();
      setOnSale(previewing || (now >= SALE_START && now < SALE_END));
    };
    check();
    const timer = window.setInterval(check, 15_000);
    return () => window.clearInterval(timer);
  }, []);
  return onSale;
}

/** Swaps the regular prices in a text for the sale prices during the sale. */
function withSalePrice(text: string, onSale: boolean) {
  return onSale
    ? text.replaceAll(COURSE_PRICE, SALE_COURSE_PRICE).replaceAll(MOBILITY_PRICE, SALE_MOBILITY_PRICE)
    : text;
}
/** Same, for page text: shows $97 crossed out before the sale price. */
function withCrossedPrice(text: string, onSale: boolean): React.ReactNode {
  if (!onSale) return text;
  return text.split(COURSE_PRICE).map((part, i) => (
    <React.Fragment key={i}>
      {i > 0 && (
        <>
          <s className="opacity-70"><span className="sr-only">Regular price </span>{COURSE_PRICE}</s>{" "}
          <strong><span className="sr-only">Sale price </span>{SALE_COURSE_PRICE}</strong>
        </>
      )}
      {withSalePrice(part, onSale)}
    </React.Fragment>
  ));
}
// Straight to her SamCart checkout. External URL, so plain <a>, not Link.
const CHECKOUT_HREF =
  "https://kneeabilitynar.mysamcart.com/checkout/1141826";
const CTA_LABEL = `Get the program, ${COURSE_PRICE}`;

/* ─── STEP 1 · HERO ────────────────────────────────────────────────────── */
const HERO_KICKER = `Self-paced course · ${COURSE_NAME}`;
// Narine's own headline, 8 Dec 2026 (replaced "Get out of knee and back pain").
const HERO_HEADLINE = "Get My Exact Knee Program";
const HERO_HEADLINE_ACCENT = "that took me from patellar tendinitis to dancing and practicing martial arts, pain-free.";
const HERO_SUBHEADLINE =
  "12 weeks, 36 workouts, built on the same method I use with my 1:1 clients. Watch them anytime, anywhere.";

/* ─── MY STORY (new section, Narine's words, 8 Dec 2026) ──────────────── */
const STORY_HEADLINE = "I've been where you are.";
const STORY_BODY =
  "I developed patellar tendinitis after 1 month of learning Brazilian Jiu Jitsu. I felt like a complete failure. So I rebuilt my knee from the ground up.";
const STORY_PHOTO = "/course-before-after.jpg";
const STORY_AFTER = "I went from skinny and fragile to doing Judo takedowns without pain.";

/* ─── SECTIONS FROM HER SAMCART PAGE (added 8 Dec 2026) ─────────────────
   Copied from her own SamCart course page at her request, in her words.
   Word strips were cut off the before/after photos, to match the judo one. */
const MUAY_THAI_TEXT = "I went from tender touch to my knees to kicking with my knees in Muay Thai!";
const MUAY_THAI_PHOTO = "/course-muay-thai.jpg";
const MUAY_THAI_CLOSER = "If I can do it, you can too.";

const SQUAT_TEXT =
  "I remember what it was like to not even be able to do a bodyweight squat. Now I'm squatting 70% of my bodyweight without pain.";
const SQUAT_PHOTO = "/course-squat.jpg";

export type Journey = {
  name: string;
  title: string;
  subtitle?: string;
  body: string;
  youtubeId: string;
};
export const JOHN: Journey = {
  name: "John",
  title: "John's Journey",
  subtitle:
    "From 13 years of knee pain, 3 knee surgeries, to playing basketball, running 10ks, and completing spartan races pain free.",
  body: "After 3 months of training, John's 13-year chronic knee pain was gone. We continued training and he was able to play basketball, run, train legs heavy, and do spartan races without pain.",
  youtubeId: "BG9niIyEjvs",
};
const JUAN: Journey = {
  name: "Juan",
  title: "Juan's Journey",
  body: "After 3-4 months, Juan went from unable to do a bodyweight squat to squatting 315-400lbs!",
  youtubeId: "GUCqQB6Hs6A",
};
export const RUZ: Journey = {
  name: "Ruz",
  title: "Ruz's Journey",
  subtitle: "Meniscus Tear Rehabbed in 5 Months",
  body: "From 18 years of knee pain, a new meniscus tear, recommended surgery, to pain free and no surgery needed in 5 months!",
  youtubeId: "PCobPVnajg8",
};
export const JAY: Journey = {
  name: "Jay",
  title: "Jay's Story",
  subtitle: "Meniscus Tear Rehabbed in 3 Months",
  body: "Jay couldn't walk across the street without pain, play with his 7 year-old son, or go up and down the stairs without holding on to the railing. Now he can! In 3 months, his pain was gone. And he's playing basketball with his son without pain!",
  youtubeId: "h_Rh9JzQaVY",
};

const RESULTS_HEADLINE = "Real Results.";
const RESULTS_HEADLINE_ACCENT = "Real People.";
const RESULTS_SUBHEAD = "Hear what my clients say about working with me.";
// Client messages (texts, DMs, comments), verbatim from her screenshots.
// Instagram stories are shown as her original images (`image`), not retyped.
export const CLIENT_TEXTS: { note?: string; bubbles?: string[]; image?: { src: string; alt: string; w: number; h: number } }[] = [
  { bubbles: ["Thank you love!!! And you know what? Today as we joined back up to the car from the beach. I was REALLY grateful for the strength I've built in my body because of you 🥹🥲🥰 AND Marcos was saying how great his knee is feeling 😏😘"] },
  { image: { src: "/course-diana.jpg", w: 1172, h: 1328, alt: "Diana smiling on a glacier in Iceland in a helmet with hiking poles, with her text: Thanks to you Nar I hiked a glacier today!" } },
  { bubbles: ["Just letting you know, I can straighten my leg out more today than I ever have been able to do since I got injured in march"] },
  { bubbles: ["Hello my dear sweet Narine, by the way miss you bunch, and I just wanted to come out and say THANK YOU, because of your training and you sessions we both were strong enough to do things that I wasn't sure I was able to, we hiked places that were difficult and hard through rocks and jungle to get to unbelievable beautiful waterfall and we were even able to do some crazy very long and very high ziplining. And all of these we did and we thanked you for it. THANK YOU! 😘😘😘🙏🙏🙏"] },
  { bubbles: ["Wow thanks for the exercises! My knee pain is almost gone from just a few days of doing them 🙌 decreased drastically on just day 1"] },
  { bubbles: ["My lower body, especially my knee feels absolutely amazing. I understand the healing process as you explained it ups and downs right now I'm basking in the feeling I have today. Thank you so much."] },
  { bubbles: ["Your program was awesome I'm back to playing baseball without pain"] },
  { bubbles: ["My game on Saturday still has me extremely sore so I didn't hit legs this weekend but considering I still didn't feel 100% confident and had 28 points I'm taking that as a win and that my knee didn't flare up afterwards either", "Wouldn't be able to without you 🙏"] },
  { note: "After 1 session 🔥", bubbles: ["My knees feel like 30% better today", "Super motivating"] },
  { bubbles: ["Narine, I have been doing those three exercises that you recommended for knee pain religiously and I actually ran my first 10k at the end of August. My average time was 16 mins a mile. I cannot thank you enough for that video. I believe I needed to strengthen the muscles around my knee. Sincerely, Anthony"] },
  { note: "Instagram story", image: { src: "/course-story-kick.jpg", w: 1179, h: 1680, alt: "Instagram story of a client kicking a bag at a Muay Thai gym, captioned: First time kicking the bag in months! Working with @knee.ability.narine is paying off. Not 100 yet but def improving." } },
  { bubbles: ["Narine is amazing she helped me out with my recovering process and it really made the difference. I can't say enough words to express my gratitude. 👏👏 you guys are in good hands! 🤗🤗"] },
  { note: "Instagram story", image: { src: "/course-story-john.jpg", w: 1179, h: 1876, alt: "Instagram story of John doing a seated good morning, captioned: After more than a decade of different PT and therapies, I'm finally feel that addressing it properly and making significant progress. Shout out to my ATG trainer @knee.ability.narine." } },
  { bubbles: ["Thank you! I turned 50. Thank you for helping me enter my best decade yet with a pain-free bang!"] },
  { bubbles: ["I played tennis on Friday and felt great!! A little sore but couldn't have gotten to this point without you! You're the best!! Thank you!!"] },
  { bubbles: ["I've been in Vegas for work doing 20k steps a day and my knee is feeling really good!"] },
];

// Her three before & afters, side by side in one section.
export const BEFORE_AFTERS: { src: string; alt: string; caption: string }[] = [
  {
    src: STORY_PHOTO,
    alt: "Before and after: Narine sitting on the floor holding her knee in pain, and Narine training judo, throwing a partner on the mat.",
    caption: STORY_AFTER,
  },
  {
    src: MUAY_THAI_PHOTO,
    alt: "Before and after: Narine standing on a slant board holding her knee in pain, and Narine kicking with her knee in Muay Thai.",
    caption: MUAY_THAI_TEXT,
  },
  {
    src: SQUAT_PHOTO,
    alt: "Before and after: Narine crouching and holding her knee in pain, and Narine doing a heavy barbell squat.",
    caption: SQUAT_TEXT,
  },
];

const PEEK_KICKER = "Sneak Peek";
const PEEK_HEADLINE = "Quick Preview of";
const PEEK_HEADLINE_ACCENT = "Your Course!";
// Narine's walkthrough of the course (YouTube), shown above the photo cards.
const PEEK_VIDEO_ID = "f0PylOUb0Nk";
const PEEK_ITEMS: { img: string; alt: string; title: string; text: string; position?: string; contain?: boolean }[] = [
  {
    img: "/course-peek-1.jpg",
    alt: "A tablet showing the course's workout and progress tracking pages.",
    contain: true,
    title: "Straight-forward program",
    text: "You don't have to be tech savvy to be able to navigate your program.",
  },
  {
    img: "/course-peek-2.jpg",
    alt: "A course lesson with an exercise video and written instructions.",
    title: "Video demonstrations",
    text: "I teach you how to do every exercise.",
  },
  {
    img: "/course-peek-3.jpg",
    alt: "Narine training at the gym.",
    title: "Cover all your bases",
    text: "Build strength that lasts from the ground up",
    position: "50% 30%",
  },
  {
    img: "/course-peek-4.jpg",
    alt: "Narine doing a lunge stretch at home.",
    title: "Accessible anywhere",
    text: "You can do this course from your home, gym, or anywhere.",
  },
];

const FOUNDING_KICKER = "The Program";
const FOUNDING_HEADLINE = "Here's What You'll Get:";
const FOUNDING_ITEMS: string[] = [
  "12-week structured knee rehab program",
  "36 workouts (3x per week)",
  "Step-by-step video demonstrations",
  "Exercise regressions and progressions",
  "Complete sets, reps & progress tracking guide",
  "Lifetime access",
];
// Mobility course: an optional $37 add-on box at SamCart checkout (it was free
// for founding members until Dec 17, 2026, 6pm). Buyers must tick it.
const MOBILITY_PRICE = "$37";
const MOBILITY_WHY =
  "I want you to get the best experience and get out of pain, and mobility is a big part of that. Doing it alongside the program will make your knee rehab even better.";
const MOBILITY_HOW = `At checkout, tick the box to add the Mobility Course to your cart for ${MOBILITY_PRICE}.`;
const FOUNDING_PHOTO = "/course-founding.jpg";
// Picture of the course on every device, shown in the hero under the title.
const HERO_PHOTO = "/course-whats-included.jpg";
// Value line instead of her in-person price (she asked not to show it).
const FOUNDING_VALUE =
  "Working with me 1:1 for 12 weeks costs a lot more. With this course, you get my knee rehab method for";

/* ─── STEP 2 · IDENTIFY THE PROBLEM ───────────────────────────────────── */
const PROBLEM_KICKER = "Sound familiar?";
const PROBLEM_HEADLINE = "Your knee hurts before you even get out of bed.";
const PROBLEM_HEADLINE_ACCENT = "And it runs your whole day.";
const PROBLEM_BODY: string[] = [
  "You check what hurts before you stand up. You plan around the stairs. You say no to the hike. The pain wakes you up at night.",
  "So you did what you were told. You rested it. You finished PT. You tried the creams, the shots, maybe even surgery. Each one helped for a while. Then the pain came back.",
];
const PROBLEM_HARD_QUESTION = "On the bad days, you start to wonder: is this just life now?";
// Her own core belief, from her 2026-08-20 notes.
const PROBLEM_CLOSER = "My answer: no pain is normal at any age, and it can be rehabbed.";

/* ─── COST OF DOING NOTHING (Narine's own points, Dec 2026) ─────────────── */
const COST_KICKER = "The cost of waiting";
const COST_HEADLINE = "The cost of doing nothing";
const COST_HEADLINE_ACCENT = "right now.";
const COST_ITEMS: { Icon: typeof Baby; title: string; text: string }[] = [
  { Icon: Baby, title: "Time with your kids", text: "Years of not spending time with your kids the way you want to." },
  { Icon: Pill, title: "Things that aren't working", text: "Wearing sleeves, taking meds, trying ice and other things that just aren't working." },
  { Icon: Wallet, title: "Money", text: "All the money spent on PT and surgeries." },
  { Icon: Briefcase, title: "Time out of work", text: "Time out of work because of the pain." },
];
const COST_CLOSER = "All of that time and money adds up. You can get better, and this course shows you how.";

/* ─── STEP 3 · PROVIDE THE SOLUTION ───────────────────────────────────── */
const METHOD_KICKER = "The Ground-Up Method";
const METHOD_HEADLINE = "Your knee is carrying load";
const METHOD_HEADLINE_ACCENT = "the rest of your leg should carry.";
const METHOD_SUBHEAD =
  "When your feet, ankles, calves and hips are weak, your knee picks up the slack. This program builds them back up, from the ground up, so your knee stops doing all the work.";
const METHOD_STEPS: { num: string; Icon: typeof Dumbbell; title: string; text: string }[] = [
  {
    num: "01",
    Icon: Dumbbell,
    title: "Build strength",
    text: "12 weeks, 36 workouts to get your recovery started and make the muscles around your knee strong again.",
  },
  {
    num: "02",
    Icon: ClipboardList,
    title: "Track your progress",
    text: "Worksheets to write down what you did and how it felt, so you can see yourself getting better.",
  },
];
// Two cards since the stretches step came out (2026-11-02), so this keeps
// the old three-step ramp's bookends: palest tint into full brand green.
const METHOD_CARD_THEMES: { bg: string; light: boolean }[] = [
  { bg: "#e3f5ee", light: false },
  { bg: "#16a07c", light: true },
];
// Her core message #1, from her 2026-08-20 notes. Matters more in a
// self-paced course than anywhere else, since she isn't there to stop you.
const METHOD_RULE = "You never push through pain.";
const METHOD_RULE_SUB =
  "If an exercise hurts, go easier. You may not be strong enough for it yet, and that's okay.";
const METHOD_CLOSER = "It's never too late to start.";

/* ─── STEP 4 · PRESENT CREDENTIALS (homepage copy, already approved) ─── */
const MEET_KICKER = "Meet Narine";
// Her SamCart "My Journey" section, 8 Dec 2026.
const MEET_HEADLINE = "My Journey Back,";
const MEET_HEADLINE_ACCENT = "And What I Discovered.";
const MEET_BODY: string[] = [
  "I'm Narine. At 30, I hurt my knee training jiu jitsu. The pain dragged on and cost me more than I expected. It lingered, got in my head, and made the simplest days a challenge.",
  "Everything changed when I built strength from the ground up: feet, ankles, calves, hamstrings, glutes, lower back. That year, I got back on the mat pain-free. I now help clients return to their sports, their passions, and normal life pain-free. If you're where I was, you can get out of pain too.",
];
const MEET_PHOTO = "/course-meet-before-after.jpg";
const MEET_STATS: { Icon: typeof Award; label: string }[] = [
  { Icon: Award, label: "ATG Certified Coach" },
  { Icon: MapPin, label: "Burbank, CA & online" },
];

/* ─── STEP 6 · SOCIAL PROOF ────────────────────────────────────────────
   Written quotes: verbatim from her Pillar course page. Videos: same real
   Instagram testimonials as the homepage. All are people she has trained. */
const PROOF_KICKER = "Real stories";
const PROOF_HEADLINE = "Hear it from people who were";
const PROOF_HEADLINE_ACCENT = "exactly where you are.";
const PROOF_SUBHEAD =
  "These are people I've trained with this method. Tap a video to watch it here.";
function instagramEmbedUrl(url: string): string {
  const clean = url.endsWith("/") ? url : `${url}/`;
  return `${clean}embed/captioned`;
}
// Ruzanna and John moved to their own sections (8 Dec 2026). `name` can be
// left empty when Narine hasn't given one; the card then shows the outcome only.
const VIDEO_TESTIMONIALS: { name: string; outcome: string; url: string }[] = [
  {
    name: "Anoushka",
    outcome: "Knee pain gone & back to dancing in 9 months",
    url: "https://www.instagram.com/p/DN4n0GiES9m/",
  },
  {
    name: "Arghist",
    outcome: "Over a year of knee pain. Rehabbed in 2 months, back on the mats and winning.",
    url: "https://www.instagram.com/p/DQpZ8QQEuv5/",
  },
  {
    name: "Mary",
    outcome: "Couldn't hike or travel after knee surgery. Back to steep hikes, pain free.",
    url: "https://www.instagram.com/p/DYiA6tyPmJt/",
  },
];
const PROOF_CARD_THEMES = [
  "linear-gradient(135deg, #16a07c 0%, #0e7a5e 100%)",
  "linear-gradient(135deg, #16324f 0%, #0d1f33 100%)",
  "linear-gradient(135deg, #2fbf94 0%, #16a07c 100%)",
  "linear-gradient(135deg, #0e7a5e 0%, #16324f 100%)",
];

/* ─── STEP 8 · SCARCITY (real, not a countdown) ───────────────────────
   The only real limit is her 1:1 capacity (homepage Step 8). The course
   is the way to start without waiting for a spot. No fake "limited spots"
   on the course itself. */
const SCARCITY_KICKER = "Why the course";
const SCARCITY_HEADLINE = "I only take a few 1:1 clients at a time.";
const SCARCITY_HEADLINE_ACCENT = "The course has no waitlist.";
const SCARCITY_BODY =
  "In-person spots in Burbank open one or two at a time. When they're full, you wait. The course lets you start my method today, from anywhere.";

/* ─── STEP 9 · FAQ (in the guarantee's slot, see header note) ────────── */
// Her SamCart FAQs, 8 Dec 2026.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Do I need the Mobility Course?",
    a: "It's an optional add-on for $37, and I recommend it. Mobility is a big part of getting out of pain, and your knee rehab will be better with it. At checkout, tick the box to add the Mobility Course to your cart.",
  },
  {
    q: "How long do I have access to this course?",
    // Narine, January 1, 2027. Update when the course moves into the membership.
    a: "For now, it's lifetime access with a one-time payment. By the end of January, this course will be moving into my membership only. So if you want it, get it now.",
  },
  {
    q: "What if the exercises hurt me and I can't do them?",
    a: "Stop when you feel pain. Skip the exercise or do the regression.",
  },
  {
    q: "Can I do this program if I have active knee pain?",
    a: "Yes, this program will help you get rid of your knee pain.",
  },
  {
    q: "How long is the course?",
    a: "This course is designed to be completed in around 3 months, with progressive workouts. You can take longer to do it. Listen to your body as you recover!",
  },
  {
    q: "What kind of equipment do I need for this course?",
    a: "You'll need basic equipment like floss bands, a wedge, a slantboard, and a bench. The bench can be replaced with a chair. Gym access is optional and can be helpful for some exercises, but not required!",
  },
  {
    q: "Can I access this course if I live outside the U.S.?",
    a: "Yes, the course is fully online and accessible worldwide.",
  },
  {
    q: "Can I take this course if I'm recovering from surgery?",
    a: "Yes, but make sure you've received clearance from your doctor to begin an exercise program like this.",
  },
];
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/* ─── STEP 10 · CALL TO ACTION ─────────────────────────────────────── */
const CTA_HEADLINE = "Your knee doesn't have to feel like this forever.";
const CTA_HEADLINE_ACCENT = "Start the program today.";
const CTA_SUBHEAD = `12 weeks, 36 workouts, worksheets, and my method, for ${COURSE_PRICE}.`;

/* ─── STEP 12 · P.S. ───────────────────────────────────────────────── */
const PS_BODY =
  `If you skipped to the bottom: the ${COURSE_NAME} is 12 weeks, 36 workouts and worksheets to track your progress. It's built on the same method I use with my 1:1 clients. It's ${COURSE_PRICE}, one time, and you can start today, from anywhere. You can also add my Lower Body Mobility Course at checkout for $37. I recommend it, because your knee rehab will be better with it.`;

// Labels for the buttons after the hero one (her SamCart wording, 8 Dec 2026).
const CTA_TRANSFORM = "Start My Transformation";
const CTA_ACCESS = "Get Instant Access";

function CheckoutButton({ size = "lg", label }: { size?: "lg" | "md"; label?: string }) {
  const onSale = useOnSale();
  const sizing =
    size === "lg" ? "px-8 py-4 text-lg shadow-xl" : "px-7 py-3.5 text-base shadow-lg";
  return (
    <a
      href={CHECKOUT_HREF}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-green-brand text-white font-medium hover:bg-green-brand-dark transition-all hover:scale-105 shadow-green-brand/25 ${sizing}`}
    >
      {withSalePrice(label ?? CTA_LABEL, onSale)}
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </a>
  );
}

function YouTubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-green-brand/10 bg-slate-900">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          className="absolute inset-0 w-full h-full"
          frameBorder={0}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-6 h-6 text-green-brand-dark ml-0.5" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function JourneySection({ journey, tinted = false, flip = false, button, children }: { journey: Journey; tinted?: boolean; flip?: boolean; button?: string; children?: React.ReactNode }) {
  return (
    <motion.section
      className={`${tinted ? "bg-slate-50 border-y border-slate-100" : "bg-white"} py-24 md:py-32 px-6 md:px-12`}
      {...fadeUp}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className={flip ? "md:order-2" : ""}>
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">Client story</p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">{journey.title}</h2>
          {journey.subtitle && (
            <p className="text-xl md:text-2xl font-serif italic text-green-brand leading-snug mb-6">{journey.subtitle}</p>
          )}
          <p className="text-lg text-slate-700 leading-relaxed">{journey.body}</p>
          {button && (
            <div className="mt-8">
              <CheckoutButton size="md" label={button} />
            </div>
          )}
        </div>
        <div className={flip ? "md:order-1" : ""}>
          <YouTubeVideo id={journey.youtubeId} title={`${journey.name}'s story`} />
          {children && <div className="mt-8 text-center">{children}</div>}
        </div>
      </div>
    </motion.section>
  );
}

export const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Course() {
  const [activeVideo, setActiveVideo] = useState<{ name: string; url: string } | null>(null);
  const onSale = useOnSale();

  return (
    <div className="min-h-screen bg-white">
      <Seo
        title={`${COURSE_NAME} | Knee Ability Narine`}
        description={`Narine's self-paced course: 12 weeks, 36 workouts, built on the same method she uses with her 1:1 clients, with worksheets to track your progress. ${COURSE_PRICE}.`}
        path="/course"
        schema={graph(localBusinessSchema(), personSchema(), FAQ_SCHEMA)}
      />

      {/* STEP 1 · Hero */}
      <motion.section
        className="relative pt-20 md:pt-24 pb-28 px-6 md:px-12 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_50%_8%,rgba(14,147,132,0.10)_0%,transparent_70%)]" />
        <div
          className="absolute inset-0 -z-10 opacity-70 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(14,147,132,0.07) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(60% 55% at 50% 28%, black 0%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(60% 55% at 50% 28%, black 0%, transparent 78%)",
          }}
          aria-hidden="true"
        />
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-8">
            {HERO_KICKER}
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] text-slate-900">
            {HERO_HEADLINE}
          </h1>
          {/* Course picture with salmon-pink arrows in its side margins pointing
              at it (Narine, Dec 2026). Pink is the warm complement of her green. */}
          <div className="relative w-full max-w-5xl mx-auto mt-2 mb-6">
            <img
              src={HERO_PHOTO}
              width={1440}
              height={720}
              alt="The Stubborn Knee Pain Fix Course shown on a computer, tablet and phones, with workout lists, exercise videos and progress tracking."
              className="w-full h-auto"
            />
            {[false, true].map((flip) => (
              <motion.svg
                key={String(flip)}
                viewBox="0 0 120 100"
                aria-hidden="true"
                className={`absolute top-[2%] w-[17%] h-auto ${flip ? "right-[1%]" : "left-[1%]"}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
              >
                <defs>
                  <linearGradient id={`hero-arrow-${flip ? "r" : "l"}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ff9a8b" />
                    <stop offset="100%" stopColor="#f06292" />
                  </linearGradient>
                </defs>
                <g
                  transform={flip ? "translate(120 0) scale(-1 1)" : undefined}
                  fill="none"
                  stroke={`url(#hero-arrow-${flip ? "r" : "l"})`}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 8 C 18 55, 55 82, 100 86" />
                  <path d="M84 72 L101 86 L83 97" />
                </g>
              </motion.svg>
            ))}
          </div>
          <p className="text-3xl md:text-5xl font-serif font-medium leading-[1.2] text-slate-900 mb-10 max-w-3xl mx-auto">
            {/* keep "pain-free" from breaking at the hyphen on phones */}
            {HERO_HEADLINE_ACCENT.split("pain-free").flatMap((part, i) =>
              i === 0 ? [part] : [<span key={i} className="whitespace-nowrap">pain-free</span>, part],
            )}
          </p>
          <div className="flex flex-col items-center gap-3">
            {onSale && (
              <p className="flex items-baseline gap-4 font-serif text-slate-900 mb-2">
                <s className="text-3xl text-slate-500"><span className="sr-only">Regular price </span>{COURSE_PRICE}</s>
                <span className="text-6xl font-medium"><span className="sr-only">Sale price </span>{SALE_COURSE_PRICE}</span>
              </p>
            )}
            <CheckoutButton />
            {onSale && <p className="font-semibold text-green-brand-dark">{SALE_NOTE}</p>}
            <p className="text-sm text-slate-500">One time. Start today.</p>
          </div>
          <p className="text-xl md:text-2xl text-slate-700 font-normal leading-relaxed mt-10 max-w-2xl mx-auto">
            {HERO_SUBHEADLINE}
          </p>
        </div>
      </motion.section>

      {/* Credibility strip */}
      <Reviews />

      {/* My story + before & afters */}
      <motion.section className="bg-white py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
            {STORY_HEADLINE}
          </h2>
          <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed mb-14 max-w-2xl mx-auto">
            {STORY_BODY}
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {BEFORE_AFTERS.map(({ src, alt, caption }) => (
              <figure key={src}>
                <img
                  src={src}
                  width={1200}
                  height={896}
                  loading="lazy"
                  alt={alt}
                  className="w-full h-auto rounded-2xl shadow-xl shadow-green-brand/10"
                />
                <figcaption className="mt-5 text-lg md:text-xl font-serif italic text-green-brand leading-snug">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-14 text-2xl md:text-3xl font-serif text-slate-900 mb-8">{MUAY_THAI_CLOSER}</p>
          <CheckoutButton label={CTA_TRANSFORM} size="md" />
        </div>
      </motion.section>

      {/* STEP 2 · Problem */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">
            {PROBLEM_KICKER}
          </p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-8">
            {PROBLEM_HEADLINE} <span className="italic text-green-brand">{PROBLEM_HEADLINE_ACCENT}</span>
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-slate-700 font-normal leading-relaxed">
            {PROBLEM_BODY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="font-serif italic text-slate-900">{PROBLEM_HARD_QUESTION}</p>
            <p className="text-slate-900 font-medium">{PROBLEM_CLOSER}</p>
          </div>
        </div>
      </motion.section>

      {/* John's Journey */}
      <JourneySection journey={JOHN} />

      {/* Real results: client texts */}
      <motion.section className="bg-white py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
              {RESULTS_HEADLINE} <span className="italic text-green-brand">{RESULTS_HEADLINE_ACCENT}</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed">{RESULTS_SUBHEAD}</p>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {CLIENT_TEXTS.map(({ note, bubbles, image }, i) => (
              <figure
                key={i}
                className="break-inside-avoid mb-6 rounded-3xl bg-gradient-to-br from-green-brand-50 to-white border border-green-brand/10 p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 text-xs font-medium uppercase tracking-[0.18em] text-green-brand-dark/70">
                  <span className="w-2 h-2 rounded-full bg-green-brand" aria-hidden="true" />
                  {note ?? "From a client"}
                </div>
                {image ? (
                  <img
                    src={image.src}
                    width={image.w}
                    height={image.h}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-2xl"
                  />
                ) : (
                <blockquote className="space-y-2">
                  {(bubbles ?? []).map((b, j) => (
                    <p key={j} className="rounded-2xl rounded-bl-md bg-slate-100 px-5 py-4 text-slate-800 leading-relaxed">
                      {b}
                    </p>
                  ))}
                </blockquote>
                )}
              </figure>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Juan's Journey */}
      <JourneySection journey={JUAN} tinted flip button={CTA_ACCESS} />

      {/* STEP 3 · Solution */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(22,160,124,0.06)_0%,transparent_70%)]" />
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">
              {METHOD_KICKER}
            </p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
              {METHOD_HEADLINE} <span className="italic text-green-brand">{METHOD_HEADLINE_ACCENT}</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed">{METHOD_SUBHEAD}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {METHOD_STEPS.map(({ num, Icon, title, text }, i) => {
              const theme = METHOD_CARD_THEMES[i];
              return (
                <motion.div
                  key={num}
                  className="group relative rounded-2xl p-8 shadow-md overflow-hidden"
                  style={{ backgroundColor: theme.bg }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
                >
                  <span
                    className={`absolute top-4 right-5 text-6xl leading-none font-serif font-semibold select-none ${
                      theme.light ? "text-white/30" : "text-green-brand/30"
                    }`}
                  >
                    {num}
                  </span>
                  <div
                    className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      theme.light ? "bg-white/15" : "bg-white/70"
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${theme.light ? "text-white" : "text-green-brand"}`} strokeWidth={1.75} />
                  </div>
                  <h3 className={`relative text-xl font-serif mb-3 ${theme.light ? "text-white" : "text-slate-900"}`}>
                    {title}
                  </h3>
                  <p className={`relative font-normal leading-relaxed ${theme.light ? "text-white/85" : "text-slate-700"}`}>
                    {text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-2xl border-2 border-green-brand-50 bg-green-brand-50/60 px-7 py-6 max-w-3xl">
            <span
              className="shrink-0 w-11 h-11 rounded-full bg-green-brand text-white flex items-center justify-center text-lg font-serif font-semibold"
              aria-hidden="true"
            >
              !
            </span>
            <div>
              <p className="text-2xl md:text-3xl font-serif font-semibold text-green-brand-dark leading-snug">
                {METHOD_RULE}
              </p>
              <p className="text-slate-600 mt-1">{METHOD_RULE_SUB}</p>
            </div>
          </div>

          <p className="mt-6 text-lg md:text-xl text-slate-900 font-medium max-w-2xl">{METHOD_CLOSER}</p>
        </div>
      </section>

      {/* STEP 4 · Credentials */}
      <section className="bg-white py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative w-full aspect-[600/431] mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-green-brand/10 bg-gradient-to-br from-green-brand to-green-brand-dark">
            <img
              src={MEET_PHOTO}
              alt="Before and after: Narine looking weak and fragile, and Narine strong and muscular flexing at the gym."
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{MEET_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-8">
              {MEET_HEADLINE} <span className="italic text-green-brand">{MEET_HEADLINE_ACCENT}</span>
            </h2>
            <div className="space-y-5 text-lg text-slate-700 font-normal leading-relaxed">
              {MEET_BODY.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {MEET_STATS.map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-slate-700">
                  <Icon className="w-5 h-5 text-green-brand" strokeWidth={1.75} />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <CheckoutButton label={CTA_ACCESS} size="md" />
            </div>
          </div>
        </div>
      </section>

      {/* Ruz's Journey */}
      <JourneySection journey={RUZ} />

      {/* Jay's Story */}
      <JourneySection journey={JAY} tinted flip button={CTA_TRANSFORM} />

      {/* STEP 6 · Social proof */}
      <section className="bg-white py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{PROOF_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
              {PROOF_HEADLINE} <span className="italic text-green-brand">{PROOF_HEADLINE_ACCENT}</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed">{PROOF_SUBHEAD}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_TESTIMONIALS.map(({ name, outcome, url }, i) => (
              <button
                key={url}
                type="button"
                onClick={() => setActiveVideo({ name: name || "Client", url })}
                className="group relative block w-full text-left aspect-[4/5] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300"
                style={{ backgroundImage: PROOF_CARD_THEMES[i % PROOF_CARD_THEMES.length] }}
              >
                <Instagram className="absolute top-4 right-4 w-5 h-5 text-white/70" strokeWidth={1.75} aria-hidden="true" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-5 h-5 text-green-brand-dark ml-0.5" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/75 via-black/20 to-transparent">
                  {name ? (
                    <>
                      <p className="text-white font-serif text-lg mb-1">{name}</p>
                      <p className="text-white/85 text-sm leading-snug">{outcome}</p>
                    </>
                  ) : (
                    <p className="text-white font-serif text-lg leading-snug">{outcome}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {activeVideo && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4 py-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              role="dialog"
              aria-modal="true"
              aria-label={`${activeVideo.name} testimonial video`}
            >
              <div
                className="relative w-full max-w-sm bg-black rounded-2xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
                <iframe
                  key={activeVideo.url}
                  src={instagramEmbedUrl(activeVideo.url)}
                  className="w-full aspect-[9/16] max-h-[80vh] bg-black"
                  frameBorder={0}
                  scrolling="no"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={`${activeVideo.name} testimonial`}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Sneak peek */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{PEEK_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900">
              {PEEK_HEADLINE} <span className="italic text-green-brand">{PEEK_HEADLINE_ACCENT}</span>
            </h2>
          </div>
          <div className="max-w-4xl mx-auto mb-14">
            <YouTubeVideo id={PEEK_VIDEO_ID} title="A walkthrough of the Stubborn Knee Pain Fix Course" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PEEK_ITEMS.map(({ img, alt, title, text, position, contain }) => (
              <div key={title} className="rounded-2xl bg-white shadow-md overflow-hidden">
                <div className={`aspect-[4/3] ${contain ? "bg-white" : "bg-slate-100"}`}>
                  <img
                    src={img}
                    alt={alt}
                    loading="lazy"
                    className={`w-full h-full ${contain ? "object-contain" : "object-cover"}`}
                    style={position ? { objectPosition: position } : undefined}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-700 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Cost of doing nothing: soft mint tint so it stands apart from the
          sections around it (Narine's pick) */}
      <motion.section className="bg-green-brand-50 border-y border-green-brand/20 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{COST_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900">
              {COST_HEADLINE} <span className="italic text-green-brand">{COST_HEADLINE_ACCENT}</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {COST_ITEMS.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-5 rounded-2xl bg-white border border-green-brand/15 shadow-sm p-6 md:p-8">
                <span className="shrink-0 w-12 h-12 rounded-full bg-green-brand-50 text-green-brand flex items-center justify-center" aria-hidden="true">
                  <Icon className="w-6 h-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-xl font-serif text-slate-900 mb-1">{title}</h3>
                  <p className="text-slate-700 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-14 text-2xl md:text-3xl font-serif text-slate-900 text-center leading-snug max-w-3xl mx-auto">
            {COST_CLOSER}
          </p>
        </div>
      </motion.section>

      {/* Founding price */}
      <motion.section className="bg-white py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <img
            src={FOUNDING_PHOTO}
            width={1200}
            height={1332}
            loading="lazy"
            alt="Narine coaching a client through a split squat at the gym."
            className="w-full max-w-md mx-auto h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <div>
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{FOUNDING_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-8">{FOUNDING_HEADLINE}</h2>
            <ul className="space-y-3 mb-10">
              {FOUNDING_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-slate-700">
                  <span className="mt-1 shrink-0 w-6 h-6 rounded-full bg-green-brand-50 text-green-brand flex items-center justify-center text-sm font-semibold" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border-2 border-green-brand/20 p-6 mb-8">
              <p className="text-slate-900">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-green-brand-dark">Price</span>
                {onSale ? (
                  <span className="flex items-baseline gap-4 font-serif mt-1">
                    <s className="text-3xl text-slate-500"><span className="sr-only">Regular price </span>{COURSE_PRICE}</s>
                    <span className="text-6xl font-medium"><span className="sr-only">Sale price </span>{SALE_COURSE_PRICE}</span>
                  </span>
                ) : (
                  <span className="block text-6xl font-serif font-medium mt-1">{COURSE_PRICE}</span>
                )}
              </p>
              <p className="text-slate-600 mt-2">One payment. Lifetime access.</p>
              {onSale && <p className="text-green-brand-dark font-semibold mt-2">{SALE_NOTE}</p>}
            </div>
            <div className="rounded-2xl bg-green-brand-50 border border-green-brand/20 p-6 mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-brand-dark mb-2">Recommended add-on</p>
              <p className="text-2xl font-serif text-slate-900 mb-3">My Lower Body Mobility Course,{" "}
                {onSale && <><s className="text-slate-500"><span className="sr-only">Regular price </span>{MOBILITY_PRICE}</s>{" "}</>}
                {onSale ? SALE_MOBILITY_PRICE : MOBILITY_PRICE}
              </p>
              <p className="text-slate-700 leading-relaxed mb-3">{MOBILITY_WHY}</p>
              <p className="text-slate-900 font-semibold leading-relaxed">{withSalePrice(MOBILITY_HOW, onSale)}</p>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              {FOUNDING_VALUE} {withCrossedPrice(COURSE_PRICE, onSale)}.
            </p>
            <CheckoutButton label={CTA_ACCESS} />
          </div>
        </div>
      </motion.section>

      {/* STEP 8 · Scarcity (real) */}
      <section className="bg-white py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{SCARCITY_KICKER}</p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
            {SCARCITY_HEADLINE} <span className="italic text-green-brand">{SCARCITY_HEADLINE_ACCENT}</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed">{SCARCITY_BODY}</p>
        </div>
      </section>

      {/* STEP 9 · FAQ (guarantee slot) */}
      <section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">Questions</p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-10">
            Before you <span className="italic text-green-brand">get started.</span>
          </h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-serif text-lg text-slate-900">
                  {q}
                  <span className="text-green-brand text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-slate-700 leading-relaxed mt-3">
                  {withSalePrice(a, onSale)}
                  {q.startsWith("What if I need more help") && (
                    <>
                      {" "}
                      <Link to="/contact" className="text-green-brand-dark underline">
                        Get in touch here.
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 10 · Call to action */}
      <section className="relative bg-navy-brand py-24 md:py-32 px-6 md:px-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_0%,rgba(22,160,124,0.18)_0%,transparent_70%)]" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight text-white mb-6">
            {CTA_HEADLINE} <span className="italic text-green-brand">{CTA_HEADLINE_ACCENT}</span>
          </h2>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10">{withCrossedPrice(CTA_SUBHEAD, onSale)}</p>
          <CheckoutButton label={CTA_TRANSFORM} />
          <div className="mt-8 flex items-center justify-center gap-2 text-white/70 text-sm">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-star-gold" fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span>
              {GOOGLE.rating.toFixed(1)} stars · {GOOGLE.reviewCount} Google reviews
            </span>
          </div>
        </div>
      </section>

      {/* STEP 12 · P.S. */}
      <section className="bg-white py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-2xl mx-auto border-l-4 border-green-brand pl-7 md:pl-9">
          <p className="font-serif italic text-xl md:text-2xl text-slate-900 leading-relaxed mb-3">P.S.</p>
          <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-8">{withCrossedPrice(PS_BODY, onSale)}</p>
          <CheckoutButton label={CTA_ACCESS} size="md" />
        </div>
      </section>
    </div>
  );
}
