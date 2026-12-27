import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, MapPin } from "lucide-react";
import Reviews from "../components/Reviews";
import Seo from "../components/Seo";
import { CLIENT_TEXTS, JAY, JOHN, JourneySection, RUZ, fadeUp } from "./Course";

/* ─────────────────────────────────────────────────────────────────────────
   7-DAY KNEE PAIN RESET: short sales page, Dec 2026.

   LINK-ONLY: noindex, out of the sitemap, and not linked from any page.
   Keep it that way unless Narine asks.

   Purpose (Narine): an assessment-style first week that leads people into
   her membership. Don't promise a cure in 7 days.

   Photos, videos and client messages are shared with the course page
   (Course.tsx). They are from people she trained for longer than 7 days,
   and the page says so.
   ───────────────────────────────────────────────────────────────────────── */

const NAME = "7-Day Knee Pain Reset";
// $54 is the full price; $27 is for people on her waitlist (Narine, Dec 2026).
const PRICE = "$27";
const FULL_PRICE = "$54";
const ACCESS = "21 days";
// Full Rehab Membership: all her programs, including the Stubborn Knee Pain Fix Course.
const MEMBERSHIP_PRICE = "$47/month";
const CHECKOUT_HREF = "https://kneeabilitynar.mysamcart.com/checkout/7-day-knee-pain-reset";

const LEARN: { title: string; text: string }[] = [
  { title: "Where your knee is today", text: "What it can do right now, and what still bothers it." },
  { title: "What needs to get stronger", text: "Your feet, ankles, calves and hips all help your knee. When they're weak, your knee picks up the slack." },
  { title: "What to do next", text: "You finish the week with a clearer idea of the help you need to keep getting better." },
];

// Order taken from her SamCart course (Dec 2026). Body areas only: exercise
// names stay inside the program.
const DAYS: string[] = [
  "Feet & Ankles",
  "Lower Legs",
  "Tendons",
  "Quads",
  "Hamstrings",
  "Hips",
  "Mobility & Your Next Step",
];

const INCLUDED: string[] = [
  "A 7-day self-assessment you follow online",
  "16 videos, with a new area to work on each day",
  `${ACCESS} of access, so you have extra time if you need it`,
  "My ground-up approach, the same one I use with my 1:1 clients",
  "A next step when the week is over: my Full Rehab Membership",
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What will I do each day?",
    a: "Each day covers a different area: feet and ankles, lower legs, tendons, quads, hamstrings, hips, and then mobility. You follow the videos and notice what feels strong, what feels weak, and what bothers your knee.",
  },
  {
    q: "Will my knee pain be gone in 7 days?",
    a: "I can't promise that. Rebuilding a knee takes longer than a week, and everyone is different. These 7 days are for getting started and finding out where your knee is right now.",
  },
  {
    q: "What equipment do I need?",
    a: "A bench, some light weights, and a sled. If you don't have a sled, you can walk backwards instead.",
  },
  {
    q: "How long do I have access?",
    a: `You have access for ${ACCESS}. The program is 7 days, so you have extra time to finish or go back to a video.`,
  },
  {
    q: "Why is the price $27?",
    a: `The full price is ${FULL_PRICE}. If you're on my waitlist, you get it for ${PRICE}.`,
  },
  {
    q: "What happens after the 7 days?",
    a: "You'll have a better idea of what your knee needs. If you want to keep going with me, the next step is my Full Rehab Membership. It's up to you.",
  },
  {
    q: "What do I get in the membership?",
    a: `You get access to all my programs for just ${MEMBERSHIP_PRICE}. That includes the Stubborn Knee Pain Fix Course, my full program on how to get out of pain.`,
  },
  {
    q: "Is the membership included?",
    a: `No. The ${NAME} is its own program for ${PRICE}. The membership is separate, at ${MEMBERSHIP_PRICE}, for when you're ready to keep going.`,
  },
  {
    q: "How is this different from the Stubborn Knee Pain Fix Course?",
    a: "The Stubborn Knee Pain Fix Course is my full 12-week program on how to get out of pain. This one is 7 days, so you can assess your knee and see how I work first. The full course is included in my membership.",
  },
  {
    q: "Can I do this if I have knee pain right now?",
    a: "Yes, it's made for people with knee pain. If your knee is badly swollen, locks, gives out, or you can't put weight on it, see a doctor first.",
  },
  {
    q: "What if an exercise hurts?",
    a: "Stop when you feel pain. You never push through it. You may not be strong enough for that exercise yet, and that's okay.",
  },
  {
    q: "Can I do this if I'm recovering from surgery?",
    a: "Yes, but make sure your doctor has cleared you to begin an exercise program like this.",
  },
  {
    q: "Can I do this if I live outside the U.S.?",
    a: "Yes, it's fully online.",
  },
];

// A short pick from the course page's client messages.
const TEXTS = CLIENT_TEXTS.filter(({ bubbles }) =>
  bubbles?.some((b) => /^(Wow thanks for the exercises|Just letting you know, I can straighten|My lower body, especially)/.test(b)),
);

function Price({ light = false }: { light?: boolean }) {
  return (
    <div className="text-center">
      <p className={`text-sm font-semibold uppercase tracking-[0.18em] mb-2 ${light ? "text-white/80" : "text-green-brand-dark"}`}>
        Waitlist price
      </p>
      <p className="flex items-baseline justify-center gap-4 font-serif">
        <s className={`text-3xl ${light ? "text-white/60" : "text-slate-400"}`}>
          <span className="sr-only">Full price </span>
          {FULL_PRICE}
        </s>
        <span className={`text-6xl font-medium ${light ? "text-white" : "text-slate-900"}`}>
          <span className="sr-only">Waitlist price </span>
          {PRICE}
        </span>
      </p>
      <p className={`mt-3 text-sm ${light ? "text-white/80" : "text-slate-600"}`}>
        Full price is {FULL_PRICE}. You have access for {ACCESS}.
      </p>
    </div>
  );
}

function BuyButton({ label = `Start my 7 days, ${PRICE}` }: { label?: string }) {
  return (
    <a
      href={CHECKOUT_HREF}
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-green-brand text-white font-medium hover:bg-green-brand-dark transition-all hover:scale-105 shadow-xl shadow-green-brand/25 px-8 py-4 text-lg"
    >
      {label}
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </a>
  );
}

const KICKER = "text-green-brand text-xs font-semibold uppercase tracking-[0.25em] mb-6";
const H2 = "text-4xl md:text-5xl font-serif leading-tight text-slate-900";

export default function KneeReset() {
  return (
    <div className="min-h-screen bg-white">
      <Seo
        title={`${NAME} | Knee Ability Narine`}
        description={`Narine's 7-day online knee self-assessment: find out where your knee is today and what it needs next. ${PRICE}.`}
        path="/7-day-knee-pain-reset"
        noindex
      />

      {/* Hero */}
      <section className="pt-20 md:pt-24 pb-20 px-6 md:px-12 bg-[radial-gradient(50%_45%_at_50%_8%,rgba(14,147,132,0.10)_0%,transparent_70%)]">
        <div className="max-w-4xl mx-auto text-center">
          <p className={KICKER}>Online self-assessment · 7 days</p>
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] text-slate-900 mb-8">{NAME}</h1>
          {/* Coral arrows above the two phones, pointing at the picture
              (Narine, Dec 2026). Coral is the warm contrast to her teal. */}
          <div className="relative mb-10">
            <img
              src="/reset-hero.webp"
              width={1805}
              height={775}
              alt="The 7-Day Knee Pain Reset shown on a laptop and two phones, with the day-by-day modules and Narine demonstrating exercises on video."
              className="w-full h-auto"
            />
            {[false, true].map((flip) => (
              <motion.svg
                key={String(flip)}
                viewBox="0 0 120 100"
                aria-hidden="true"
                className={`absolute -top-[17%] w-[14%] h-auto ${flip ? "right-[2%]" : "left-[2%]"}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
              >
                <g
                  transform={flip ? "translate(120 0) scale(-1 1)" : undefined}
                  fill="none"
                  stroke="#ff6250"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 8 C 18 55, 55 82, 100 86" />
                  <path d="M82 68 L102 86 L80 95" />
                </g>
              </motion.svg>
            ))}
          </div>
          <p className="text-2xl md:text-3xl font-serif italic text-green-brand leading-snug mb-6">
            Find out where your knee is today, and what it needs to get better.
          </p>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto mb-10">
            Give me 7 days. You'll get started, learn what your knee can do right now, and know what to do next.
          </p>
          <div className="mb-8"><Price /></div>
          <BuyButton />
        </div>
      </section>

      <Reviews />

      {/* Problem */}
      <motion.section className="bg-slate-50 border-y border-slate-100 py-20 md:py-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <p className={KICKER}>Sound familiar?</p>
          <h2 className={`${H2} mb-8`}>
            You've tried things for your knee. <span className="italic text-green-brand">The pain came back.</span>
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed">
            <p>You rested it. You finished PT. You tried the creams, the shots, maybe even surgery. Each one helped for a while.</p>
            <p>Before you try one more thing, find out what your knee needs. That's what this week is for.</p>
            <p className="text-slate-900 font-medium">No pain is normal at any age, and most of it can be rehabbed.</p>
          </div>
        </div>
      </motion.section>

      {/* What the week is for */}
      <motion.section className="py-20 md:py-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto">
          <p className={KICKER}>What the 7 days are for</p>
          <h2 className={`${H2} mb-12 max-w-2xl`}>
            By the end of the week, <span className="italic text-green-brand">you'll know more about your knee.</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {LEARN.map(({ title, text }) => (
              <div key={title} className="rounded-2xl bg-green-brand-50 p-8">
                <h3 className="text-xl font-serif text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-700 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-lg md:text-xl text-slate-900 font-medium">
            You never push through pain. If an exercise hurts, go easier.
          </p>
        </div>
      </motion.section>

      {/* Day by day */}
      <motion.section className="pb-20 md:pb-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <h2 className={`${H2} mb-4`}>
            Your week, <span className="italic text-green-brand">from the ground up.</span>
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-8">Each day you check a different area that helps your knee.</p>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {DAYS.map((area, i) => (
              <li key={area} className="flex items-baseline gap-6 py-4">
                <span className="w-16 shrink-0 text-sm font-semibold text-green-brand-dark">Day {i + 1}</span>
                <span className="text-xl font-serif text-slate-900">{area}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10"><BuyButton label="Start my 7 days" /></div>
        </div>
      </motion.section>

      {/* Meet Narine */}
      <section className="bg-slate-50 border-y border-slate-100 py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <img
            src="/course-meet-before-after.jpg"
            alt="Before and after: Narine looking weak and fragile, and Narine strong and muscular flexing at the gym."
            loading="lazy"
            className="w-full h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <div>
            <p className={KICKER}>Meet Narine</p>
            <h2 className={`${H2} mb-8`}>I've been where you are.</h2>
            <div className="space-y-5 text-lg text-slate-700 leading-relaxed">
              <p>I'm Narine. At 30, I hurt my knee training jiu jitsu. It lingered, got in my head, and made the simplest days a challenge.</p>
              <p>Everything changed when I built strength from the ground up: feet, ankles, calves, hamstrings, glutes, lower back. That year, I got back on the mat pain-free. Now I help clients do the same.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-700">
              <span className="flex items-center gap-2"><Award className="w-5 h-5 text-green-brand" /> ATG Certified Coach</span>
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-green-brand" /> Burbank, CA & online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Client results */}
      <motion.section className="pt-20 md:pt-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className={`${H2} mb-6`}>
            Real Results. <span className="italic text-green-brand">Real People.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto mb-12">
            These are clients I've trained. The big changes took months of work, not 7 days. Your 7 days are the start.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {TEXTS.map(({ bubbles }, i) => (
              <figure key={i} className="rounded-3xl bg-green-brand-50 border border-green-brand/10 p-6">
                <figcaption className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-green-brand-dark">From a client</figcaption>
                <blockquote className="text-slate-800 leading-relaxed">{bubbles?.join(" ")}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </motion.section>
      <JourneySection journey={JOHN} />
      <JourneySection journey={JAY} tinted flip />
      <JourneySection journey={RUZ} />

      {/* What you get + price */}
      <motion.section className="bg-green-brand-50 border-y border-green-brand/20 py-20 md:py-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <img
            src="/course-founding.jpg"
            width={1200}
            height={1332}
            loading="lazy"
            alt="Narine coaching a client through a split squat at the gym."
            className="w-full max-w-md mx-auto h-auto rounded-3xl shadow-2xl shadow-green-brand/10"
          />
          <div>
            <p className={KICKER}>{NAME}</p>
            <h2 className={`${H2} mb-8`}>Here's What You'll Get:</h2>
            <ul className="space-y-3 mb-10">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-slate-700">
                  <span className="text-green-brand font-semibold" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white border border-green-brand/20 p-8 text-center">
              <div className="mb-6"><Price /></div>
              <BuyButton label="Start my 7 days" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* After the 7 days */}
      <motion.section className="py-20 md:py-28 px-6 md:px-12" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <p className={KICKER}>After the 7 days</p>
          <h2 className={`${H2} mb-6`}>
            Keep going with me <span className="italic text-green-brand">in my membership.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
            Getting strong takes longer than a week. Once you know where your knee is, my Full Rehab Membership is the next step, so you can keep building and don't have to figure it out alone.
          </p>
        </div>
      </motion.section>

      {/* FAQ */}
      <section className="bg-slate-50 border-y border-slate-100 py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <p className={KICKER}>Questions</p>
          <h2 className={`${H2} mb-10`}>
            Before you <span className="italic text-green-brand">get started.</span>
          </h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-serif text-lg text-slate-900">
                  {q}
                  <span className="text-green-brand text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-slate-700 leading-relaxed mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="bg-navy-brand py-20 md:py-28 px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight text-white mb-8">
            Your knee doesn't have to <span className="italic text-green-brand">feel like this forever.</span>
          </h2>
          <div className="mb-8"><Price light /></div>
          <BuyButton label="Start my 7 days" />
        </div>
      </section>
    </div>
  );
}
