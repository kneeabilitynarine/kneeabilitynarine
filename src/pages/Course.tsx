import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Dumbbell,
  ClipboardList,
  Mountain,
  Moon,
  Footprints,
  ShieldCheck,
  Users,
  Award,
  MapPin,
  Clock,
  Play,
  Instagram,
  X,
  Star,
  AlertTriangle,
  Quote,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reviews from "../components/Reviews";
import { GOOGLE } from "../data/reviews";
import Seo from "../components/Seo";
import { graph, localBusinessSchema, personSchema } from "../lib/schema";

/* ─────────────────────────────────────────────────────────────────────────
   COURSE SALES PAGE: Stubborn Knee Pain Fix Course ($47, was $97, self-paced).
   Renamed from "Back to Sports Knee Rehab Program" and repriced at
   Narine's request, 8 Dec 2026.
   Renamed from "Knee Ability Rehab Program" at Narine's request, 20 Oct 2026.

   UNLISTED ON PURPOSE. This page is its own link to send people, not part
   of the website: noindex, excluded from sitemap.xml, and nothing on the
   site links here. Keep it that way unless Joshua says otherwise.

   Structure mirrors the homepage's 12-step sales letter (Joshua's
   template). Step 9 (guarantee) is left out, same as the homepage: the
   course's guarantee/refund terms are still unconfirmed with Narine, so
   nothing is claimed either way. The FAQ sits in that slot instead.

   Course facts come only from her live Pillar page (read 2026-09-23):
   name, $397 price, 15 exercises, anytime/anywhere access, accountability
   worksheets, and the John / Lola / Russ quotes. Everything else is her
   already-approved site copy.

   2026-11-02: the "5 guided stretches" were removed everywhere on this page
   at Narine's request — she's pulling them out into a separate mobility
   course. Her Pillar page still lists them in its "Includes" ticks and the
   course itself still contains them, so both need to change on her side
   before this page is sent to anyone new, or the handoff contradicts itself.

   The $595 "was" price on her Pillar page is deliberately NOT shown here
   until it's confirmed it was a real former price.
   ───────────────────────────────────────────────────────────────────────── */

const COURSE_NAME = "Stubborn Knee Pain Fix Course";
const COURSE_PRICE = "$47";
// Shown crossed out next to COURSE_PRICE, at Narine's request (8 Dec 2026).
const COURSE_WAS_PRICE = "$97";

/** Renders text with every COURSE_PRICE shown as "~~$97~~ $47". Plain
 *  strings (SEO description, FAQ schema) keep just COURSE_PRICE. */
function withWasPrice(text: string) {
  const parts = text.split(COURSE_PRICE);
  return parts.flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span key={i} className="whitespace-nowrap">
            <s className="opacity-60">{COURSE_WAS_PRICE}</s>{" "}
            <span className="sr-only">now </span>
            {COURSE_PRICE}
          </span>,
          part,
        ],
  );
}
// Straight to her SamCart checkout. External URL, so plain <a>, not Link.
const CHECKOUT_HREF =
  "https://kneeabilitynar.mysamcart.com/stubborn-knee-pain-fix-course/";
const CTA_LABEL = `Get the program, ${COURSE_PRICE}`;

/* ─── STEP 1 · HERO ────────────────────────────────────────────────────── */
const HERO_KICKER = `Self-paced course · ${COURSE_NAME}`;
// Narine's own headline, 8 Dec 2026 (replaced "Get out of knee and back pain").
const HERO_HEADLINE = "Get the step-by-step knee program";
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

type Journey = {
  name: string;
  title: string;
  subtitle?: string;
  body: string;
  youtubeId: string;
};
const JOHN: Journey = {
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
const RUZ: Journey = {
  name: "Ruz",
  title: "Ruz's Journey",
  subtitle: "Meniscus Tear Rehabbed in 5 Months",
  body: "From 18 years of knee pain, a new meniscus tear, recommended surgery, to pain free and no surgery needed in 5 months!",
  youtubeId: "PCobPVnajg8",
};
const JAY: Journey = {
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
const CLIENT_TEXTS: { note?: string; bubbles: string[] }[] = [
  { bubbles: ["Thank you love!!! And you know what? Today as we joined back up to the car from the beach. I was REALLY grateful for the strength I've built in my body because of you 🥹🥲🥰 AND Marcos was saying how great his knee is feeling 😏😘"] },
  { bubbles: ["Just letting you know, I can straighten my leg out more today than I ever have been able to do since I got injured in march"] },
  { bubbles: ["Hello my dear sweet Narine, by the way miss you bunch, and I just wanted to come out and say THANK YOU, because of your training and you sessions we both were strong enough to do things that I wasn't sure I was able to, we hiked places that were difficult and hard through rocks and jungle to get to unbelievable beautiful waterfall and we were even able to do some crazy very long and very high ziplining. And all of these we did and we thanked you for it. THANK YOU! 😘😘😘🙏🙏🙏"] },
  { bubbles: ["Wow thanks for the exercises! My knee pain is almost gone from just a few days of doing them 🙌 decreased drastically on just day 1"] },
  { bubbles: ["My lower body, especially my knee feels absolutely amazing. I understand the healing process as you explained it ups and downs right now I'm basking in the feeling I have today. Thank you so much."] },
  { bubbles: ["Your program was awesome I'm back to playing baseball without pain"] },
  { note: "After 1 session 🔥", bubbles: ["My knees feel like 30% better today", "Super motivating"] },
  { bubbles: ["Narine, I have been doing those three exercises that you recommended for knee pain religiously and I actually ran my first 10k at the end of August. My average time was 16 mins a mile. I cannot thank you enough for that video. I believe I needed to strengthen the muscles around my knee. Sincerely, Anthony"] },
  { bubbles: ["First time kicking the bag in months! Working with @knee.ability.narine is paying off. Not 100 yet but def improving"] },
  { bubbles: ["Narine is amazing she helped me out with my recovering process and it really made the difference. I can't say enough words to express my gratitude. 👏👏 you guys are in good hands! 🤗🤗"] },
  { bubbles: ["Many of you know of my history with knee injuries. After more than a decade of different PT and therapies, I'm finally feel that addressing it properly and making significant progress. Shout out to my ATG TRAINER @knee.ability.narine"] },
  { bubbles: ["Thank you! I turned 50. Thank you for helping me enter my best decade yet with a pain-free bang!"] },
  { bubbles: ["I played tennis on Friday and felt great!! A little sore but couldn't have gotten to this point without you! You're the best!! Thank you!!"] },
  { bubbles: ["I've been in Vegas for work doing 20k steps a day and my knee is feeling really good!"] },
];

const DIANA_HEADLINE = "Diana is out of pain and hiking glaciers in 5 months";
const DIANA_BODY =
  "Diana is an avid hiker and hurt her knee hiking. She had vacations planned to Yosemite, Iceland, and Holland which included very challenging hiking trails. After 5 months of working with me, she is out of pain and completed a very challenging hiking trail on a glacier in Iceland.";
const DIANA_CLOSER = "If she can do it, you can too!";
const DIANA_PHOTO = "/course-diana.jpg";

const PEEK_KICKER = "Sneak Peek";
const PEEK_HEADLINE = "Quick Preview of";
const PEEK_HEADLINE_ACCENT = "Your Course!";
const PEEK_ITEMS: { img: string; alt: string; title: string; text: string; position?: string }[] = [
  {
    img: "/course-peek-1.jpg",
    alt: "The course home page, showing the lesson list and tracking sheets.",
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

const FOUNDING_KICKER = "Founding Price";
const FOUNDING_HEADLINE = "Here's What You'll Get:";
const FOUNDING_ITEMS: string[] = [
  "12-week structured knee rehab program",
  "36 workouts (3x per week)",
  "Step-by-step video demonstrations",
  "Exercise regressions and progressions",
  "Complete sets, reps & progress tracking guide",
  "Lifetime access",
  "BONUS: FREE Mobility Course",
];
const FOUNDING_PHOTO = "/course-founding.jpg";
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
  "Everything changed when I built strength from the ground up: feet, ankles, calves, hamstrings, glutes, lower back. That year, I got back on the mat pain-free. I have now helped 100s of clients return to their sports, their passions, and normal life pain-free. If you're where I was, you can get out of pain too.",
];
const MEET_PHOTO = "/course-meet-before-after.jpg";
const MEET_STATS: { Icon: typeof Award; label: string }[] = [
  { Icon: Award, label: "ATG Certified Coach" },
  { Icon: Users, label: "Helped 100s of people get out of pain" },
  { Icon: MapPin, label: "Burbank, CA & online" },
];

/* ─── STEP 5 · SHOW THE BENEFITS ──────────────────────────────────────
   Real outcomes from her 1:1 clients (reviews.ts), framed honestly as
   what her clients got back, not as promised course results. */
const BENEFITS_KICKER = "What changes";
const BENEFITS_HEADLINE = "This is what my clients";
const BENEFITS_HEADLINE_ACCENT = "got back.";
const BENEFITS_SUBHEAD = "The course is built on the same method.";
const BENEFITS: { Icon: typeof Mountain; title: string; text: string }[] = [
  {
    Icon: Dumbbell,
    title: "The sport they love",
    text: "Dancing, golf, martial arts, wrestling. Whatever they had to give up.",
  },
  {
    Icon: Mountain,
    title: "The hikes they used to skip",
    text: "The steep ones too, not the flat loop they settled for.",
  },
  {
    Icon: Moon,
    title: "A full night's sleep",
    text: "No more reaching for Advil at 2 a.m.",
  },
  {
    Icon: Users,
    title: "Time with their kids",
    text: "Saying yes without checking what their knee can handle first.",
  },
  {
    Icon: Footprints,
    title: "A day on their feet",
    text: "20,000 steps on vacation, and feeling good the next morning.",
  },
  {
    Icon: ShieldCheck,
    title: "Trust in their body",
    text: "No surgery, no shots, no steroids.",
  },
];

/* ─── STEP 6 · SOCIAL PROOF ────────────────────────────────────────────
   Written quotes: verbatim from her Pillar course page. Videos: same real
   Instagram testimonials as the homepage. All are people she has trained. */
const PROOF_KICKER = "Real stories";
const PROOF_HEADLINE = "Hear it from people who were";
const PROOF_HEADLINE_ACCENT = "exactly where you are.";
const PROOF_SUBHEAD =
  "These are people I've trained with this method. Tap a video to watch it here.";
const QUOTES: { name: string; text: string }[] = [
  {
    name: "John",
    text: "After more than a decade of different PT therapies, I finally feel I'm addressing my knee pain properly and making significant progress, thanks to Narine.",
  },
  {
    name: "Lola",
    text: "I am very tall and my knees aren't strong enough for longevity. I have felt stronger and better in my body after working with Narine and it's only been 5 weeks. Can't wait to see where this leads me!",
  },
  {
    name: "Russ",
    text: "My lower body, especially my knee feels absolutely amazing. I understand the healing process has ups and downs, but I'm basking in the feeling I have today.",
  },
];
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

/* ─── STEP 7 · MAKE THE OFFER ──────────────────────────────────────────
   Contents verbatim in substance from her Pillar page. */
const OFFER_KICKER = "What you get";
const OFFER_HEADLINE = "Everything inside the";
const OFFER_HEADLINE_ACCENT = `${COURSE_NAME}.`;
const OFFER_ITEMS: { Icon: typeof Dumbbell; title: string; text: string }[] = [
  {
    Icon: Dumbbell,
    title: "12 weeks, 36 workouts",
    text: "Picked to get your recovery started and build your strength back up.",
  },
  {
    Icon: Clock,
    title: "Anytime, anywhere",
    text: "Log in whenever it suits you. Go at your own pace.",
  },
  {
    Icon: ClipboardList,
    title: "Accountability worksheets",
    text: "Track what you did and how it felt, so you can see your progress.",
  },
];
// Sets up the Pillar handoff so the change of page isn't a surprise.
const OFFER_NEXT_STEP =
  "When you click, you'll make an account on my course page and pay there. Then you can start right away.";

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
    q: "How long do I have access to this course?",
    a: "You have lifetime access with a one-time payment.",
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

/* ─── STEP 11 · WARNING ────────────────────────────────────────────── */
const WARNING_HEADLINE = "The longer you wait,";
const WARNING_HEADLINE_ACCENT = "the harder it is to undo.";
const WARNING_BODY: string[] = [
  "Pain like this keeps coming back, week after week.",
  "The longer that goes on, the more work it takes to fix.",
];
const WARNING_CLOSER = "It's not too late to start. But every week you wait is a week you don't get back.";

/* ─── STEP 12 · P.S. ───────────────────────────────────────────────── */
const PS_BODY =
  `If you skipped to the bottom: the ${COURSE_NAME} is 12 weeks, 36 workouts and worksheets to track your progress. It's built on the same method I use with my 1:1 clients. It's ${COURSE_PRICE}, one time, and you can start today, from anywhere.`;

// Labels for the buttons after the hero one (her SamCart wording, 8 Dec 2026).
const CTA_TRANSFORM = "Start My Transformation";
const CTA_ACCESS = "Get Instant Access";

function CheckoutButton({ size = "lg", label }: { size?: "lg" | "md"; label?: string }) {
  const sizing =
    size === "lg" ? "px-8 py-4 text-lg shadow-xl" : "px-7 py-3.5 text-base shadow-lg";
  return (
    <a
      href={CHECKOUT_HREF}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-green-brand text-white font-medium hover:bg-green-brand-dark transition-all hover:scale-105 shadow-green-brand/25 ${sizing}`}
    >
      {label ?? withWasPrice(CTA_LABEL)}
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

function JourneySection({ journey, tinted = false, flip = false, button }: { journey: Journey; tinted?: boolean; flip?: boolean; button?: string }) {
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
        </div>
      </div>
    </motion.section>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Course() {
  const [activeVideo, setActiveVideo] = useState<{ name: string; url: string } | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Seo
        title={`${COURSE_NAME} | Knee Ability Narine`}
        description={`Narine's self-paced course: 12 weeks, 36 workouts, built on the same method she uses with her 1:1 clients, with worksheets to track your progress. ${COURSE_PRICE}.`}
        path="/course"
        schema={graph(localBusinessSchema(), personSchema(), FAQ_SCHEMA)}
        noindex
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
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-8">
            {HERO_KICKER}
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] text-slate-900 mb-8">
            {HERO_HEADLINE}{" "}
            <motion.span
              className="italic text-green-brand block mt-4 text-3xl md:text-5xl leading-[1.2]"
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.65 }}
            >
              {/* keep "pain-free" from breaking at the hyphen on phones */}
              {HERO_HEADLINE_ACCENT.split("pain-free").flatMap((part, i) =>
                i === 0 ? [part] : [<span key={i} className="whitespace-nowrap">pain-free</span>, part],
              )}
            </motion.span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 font-normal leading-relaxed mb-12 max-w-2xl mx-auto">
            {HERO_SUBHEADLINE}
          </p>
          <div className="flex flex-col items-center gap-3">
            <CheckoutButton />
            <p className="text-sm text-slate-500">One time. Start today.</p>
          </div>
        </div>
      </motion.section>

      {/* Credibility strip */}
      <Reviews />

      {/* My story */}
      <motion.section className="bg-white py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
            {STORY_HEADLINE}
          </h2>
          <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed mb-12 max-w-2xl mx-auto">
            {STORY_BODY}
          </p>
          <img
            src={STORY_PHOTO}
            width={1200}
            height={896}
            loading="lazy"
            alt="Before and after: Narine sitting on the floor holding her knee in pain, and Narine training judo, throwing a partner on the mat."
            className="w-full h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <p className="mt-10 text-2xl md:text-3xl font-serif italic text-green-brand leading-snug max-w-2xl mx-auto">
            {STORY_AFTER}
          </p>
        </div>
      </motion.section>

      {/* Muay Thai before & after */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl md:text-4xl font-serif leading-snug text-slate-900 mb-12">{MUAY_THAI_TEXT}</p>
          <img
            src={MUAY_THAI_PHOTO}
            width={1200}
            height={896}
            loading="lazy"
            alt="Before and after: Narine standing on a slant board holding her knee in pain, and Narine kicking with her knee in Muay Thai."
            className="w-full h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <p className="mt-10 text-2xl md:text-3xl font-serif italic text-green-brand mb-8">{MUAY_THAI_CLOSER}</p>
          <CheckoutButton label={CTA_TRANSFORM} size="md" />
        </div>
      </motion.section>

      {/* John's Journey */}
      <JourneySection journey={JOHN} />

      {/* Squat before & after */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto text-center">
          <img
            src={SQUAT_PHOTO}
            width={1200}
            height={896}
            loading="lazy"
            alt="Before and after: Narine crouching and holding her knee in pain, and Narine doing a heavy barbell squat."
            className="w-full h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <p className="mt-10 text-2xl md:text-3xl font-serif italic text-green-brand leading-snug mb-8 max-w-2xl mx-auto">
            {SQUAT_TEXT}
          </p>
          <CheckoutButton label={CTA_TRANSFORM} size="md" />
        </div>
      </motion.section>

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
            {CLIENT_TEXTS.map(({ note, bubbles }, i) => (
              <figure
                key={i}
                className="break-inside-avoid mb-6 rounded-3xl bg-gradient-to-br from-green-brand-50 to-white border border-green-brand/10 p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 text-xs font-medium uppercase tracking-[0.18em] text-green-brand-dark/70">
                  <span className="w-2 h-2 rounded-full bg-green-brand" aria-hidden="true" />
                  {note ?? "From a client"}
                </div>
                <blockquote className="space-y-2">
                  {bubbles.map((b, j) => (
                    <p key={j} className="rounded-2xl rounded-bl-md bg-slate-100 px-5 py-4 text-slate-800 leading-relaxed">
                      {b}
                    </p>
                  ))}
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Juan's Journey */}
      <JourneySection journey={JUAN} tinted flip button={CTA_ACCESS} />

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
          </div>
        </div>
      </section>

      {/* Diana */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">Client story</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-8">{DIANA_HEADLINE}</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">{DIANA_BODY}</p>
            <p className="text-2xl font-serif italic text-green-brand">{DIANA_CLOSER}</p>
          </div>
          <img
            src={DIANA_PHOTO}
            width={600}
            height={519}
            loading="lazy"
            alt="Diana standing on a glacier in Iceland, with her text: Thanks to you Nar I hiked a glacier today!"
            className="w-full max-w-md mx-auto h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
        </div>
      </motion.section>

      {/* Ruz's Journey */}
      <JourneySection journey={RUZ} />

      {/* Jay's Story */}
      <JourneySection journey={JAY} tinted flip button={CTA_TRANSFORM} />

      {/* STEP 5 · Benefits */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{BENEFITS_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-6">
              {BENEFITS_HEADLINE} <span className="italic text-green-brand">{BENEFITS_HEADLINE_ACCENT}</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed">{BENEFITS_SUBHEAD}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white border border-slate-100 p-7 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-green-brand-50 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-green-brand" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-serif text-slate-900 mb-2 leading-snug">{title}</h3>
                <p className="text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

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

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {QUOTES.map(({ name, text }) => (
              <figure key={name} className="rounded-2xl bg-slate-50 border border-slate-100 p-7">
                <Quote className="w-6 h-6 text-green-brand mb-4" strokeWidth={1.75} aria-hidden="true" />
                <blockquote className="text-slate-700 leading-relaxed mb-4">"{text}"</blockquote>
                <figcaption className="font-serif text-slate-900">{name}</figcaption>
              </figure>
            ))}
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PEEK_ITEMS.map(({ img, alt, title, text, position }) => (
              <div key={title} className="rounded-2xl bg-white shadow-md overflow-hidden">
                <div className="aspect-[4/3] bg-slate-100">
                  <img
                    src={img}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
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
              <p className="text-slate-500">
                Regular price: <s className="text-2xl font-serif text-slate-400">{COURSE_WAS_PRICE}</s>
              </p>
              <p className="text-slate-900 mt-1">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-green-brand-dark">Exclusive waitlist price</span>
                <span className="block text-6xl font-serif font-medium mt-1">{COURSE_PRICE}</span>
              </p>
              <p className="text-slate-600 mt-2">One payment. Lifetime access.</p>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              {FOUNDING_VALUE} {COURSE_PRICE}.
            </p>
            <CheckoutButton label={CTA_ACCESS} />
          </div>
        </div>
      </motion.section>

      {/* STEP 7 · The offer */}
      <motion.section
        className="relative bg-slate-50 border-y border-slate-100 py-24 md:py-32 px-6 md:px-12 overflow-hidden"
        {...fadeUp}
      >
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6">{OFFER_KICKER}</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900">
              {OFFER_HEADLINE} <span className="italic text-green-brand">{OFFER_HEADLINE_ACCENT}</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {OFFER_ITEMS.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-5 rounded-2xl bg-white p-7 shadow-md">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-green-brand-50 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-green-brand" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-700 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-white border-2 border-green-brand/20 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <div className="shrink-0">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1">{COURSE_NAME}</p>
              <p className="text-3xl font-serif text-slate-400"><s>{COURSE_WAS_PRICE}</s></p>
              <p className="text-6xl font-serif font-medium text-slate-900"><span className="sr-only">Now </span>{COURSE_PRICE}</p>
              <p className="text-slate-600 mt-1">One time.</p>
            </div>
            <div className="flex flex-col items-start gap-4">
              <CheckoutButton label={CTA_ACCESS} />
              <p className="text-slate-600 text-sm max-w-md">{OFFER_NEXT_STEP}</p>
            </div>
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
                  {withWasPrice(a)}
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
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10">{withWasPrice(CTA_SUBHEAD)}</p>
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

      {/* STEP 11 · Warning */}
      <section className="bg-slate-50 border-b border-slate-100 py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-8">
            <AlertTriangle className="w-6 h-6 text-slate-700" strokeWidth={1.75} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-slate-900 mb-8">
            {WARNING_HEADLINE} <span className="italic text-green-brand">{WARNING_HEADLINE_ACCENT}</span>
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-slate-700 font-normal leading-relaxed mb-8">
            {WARNING_BODY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className="text-xl md:text-2xl font-serif text-slate-900 leading-snug">{WARNING_CLOSER}</p>
        </div>
      </section>

      {/* STEP 12 · P.S. */}
      <section className="bg-white py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-2xl mx-auto border-l-4 border-green-brand pl-7 md:pl-9">
          <p className="font-serif italic text-xl md:text-2xl text-slate-900 leading-relaxed mb-3">P.S.</p>
          <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-8">{withWasPrice(PS_BODY)}</p>
          <CheckoutButton label={CTA_ACCESS} size="md" />
        </div>
      </section>
    </div>
  );
}
