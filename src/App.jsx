import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHONE_DISPLAY = "+60 11-2310 9392";
const PHONE_TEL = "+601123109392";
const WHATSAPP_URL = "https://wa.me/601123109392";
const LOGO_URL = "";

const tabs = ["HOME", "ABOUT", "FAQ"];

const stats = [
  { value: "RM12M+", label: "Sales Influenced" },
  { value: "+240%", label: "Lead Growth" },
  { value: "85K+", label: "Qualified Leads" },
  { value: "RM5M+", label: "Ad Spend Optimised" },
];

const services = [
  ["01", "Performance Ads", "Google, Meta and retargeting campaigns designed to generate qualified enquiries."],
  ["02", "Premium Landing Pages", "High-converting pages with sharper messaging, trust flow and luxury visual direction."],
  ["03", "SEO Authority", "Search strategy, content structure and technical SEO built for long-term visibility."],
  ["04", "Growth Tracking", "Pixel setup, analytics dashboards and conversion tracking so decisions are based on numbers."],
];

const seoPoints = [
  ["Buyer-Intent Keywords", "We target searches from people already looking for solutions, not random traffic."],
  ["Technical Foundation", "Clean structure, speed, metadata and internal links so Google can understand your site clearly."],
  ["Content That Converts", "SEO pages written to rank, build trust and guide visitors toward enquiry."],
];

const process = [
  ["01", "Audit", "We review your brand, website, campaigns, tracking and customer journey to find the biggest leaks."],
  ["02", "Strategy", "We build a clear growth plan around positioning, traffic channels, funnels and conversion goals."],
  ["03", "Build", "We create or improve the ads, landing pages, SEO structure and tracking foundation."],
  ["04", "Optimise", "We measure what works, cut waste, improve conversion and scale the strongest channels."],
];

const aiMarketing = [
  ["AI-Assisted Ad Testing", "Generate and test sharper angles, hooks and creative variations faster."],
  ["AI SEO Content Scaling", "Plan content clusters, briefs and search intent maps with more speed and structure."],
  ["AI Data Analysis", "Spot campaign patterns, weak points and optimisation opportunities more clearly."],
  ["AI Landing Page Insights", "Improve messaging, section flow and conversion points based on user behaviour."],
];

const proof = [
  { type: "F&B Brand", result: "+38% sales uplift", text: "Improved funnel, creative direction and campaign retargeting to convert more enquiries into bookings." },
  { type: "Property Campaign", result: "1,200+ leads", text: "Built a premium lead funnel with clearer positioning and better sales follow-up tracking." },
  { type: "Ecommerce Store", result: "2.7x ROAS", text: "Restructured creative testing, audience segments and tracking to cut wasted spend." },
];

const why = [
  ["Premium Positioning", "Your brand is shaped to feel more valuable, trustworthy and easier to choose."],
  ["Revenue Thinking", "We focus on sales, enquiries and ROI — not just impressions and vanity metrics."],
  ["Clear Execution", "You get strategy, creative, landing pages and tracking working together in one system."],
];

const faqs = [
  ["How fast can I see results?", "Paid ads can start generating leads within weeks. SEO takes longer, but compounds over time."],
  ["Do you handle everything?", "Yes — strategy, ads, landing pages, tracking, reporting and optimisation."],
  ["What kind of clients do you work with?", "Brands serious about growth, premium positioning and measurable business results."],
  ["Can you work with existing campaigns?", "Yes. We can audit what is already running, identify leaks and improve the funnel."],
];

function Logo() {
  if (LOGO_URL) return <img src={LOGO_URL} alt="Be Easy Marketing" className="h-9 w-auto" />;
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#f7d774] to-[#a97918] text-black font-bold shadow-[0_0_30px_rgba(212,175,55,0.28)]">
        BE
      </div>
      <div className="leading-tight">
        <div className="font-semibold tracking-wide">Be Easy</div>
        <div className="text-xs uppercase tracking-[0.28em] text-[#d4af37]">Marketing</div>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function PageShell({ children }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={String(children?.type) + Math.random()}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function HomePage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <PageShell>
      <>
        <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-2 text-xs text-[#f4d36f] sm:text-sm">
              Premium digital growth studio
            </div>
            <h1 className="max-w-5xl text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl md:leading-[0.95]">
              Make your brand look expensive — and sell like a machine.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/62 sm:text-lg sm:leading-8">
              Be Easy Marketing builds luxury-grade funnels, performance campaigns and conversion systems for brands that want sharper positioning and measurable sales growth.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <motion.a whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-medium text-black transition hover:bg-[#f5d76b] sm:px-8 sm:py-4 sm:text-base">
                Start Growth Conversation <ArrowIcon />
              </motion.a>
              <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/85 transition hover:border-[#d4af37] hover:text-[#d4af37] sm:px-8 sm:py-4 sm:text-base">
                {PHONE_DISPLAY}
              </motion.a>
            </div>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <div className="absolute -inset-6 rounded-full bg-[#d4af37]/10 blur-3xl sm:-inset-10" />
            <div className="relative rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-6">
              <div className="rounded-[1.25rem] border border-[#d4af37]/20 bg-black/50 p-5 sm:rounded-[1.5rem] sm:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-[#d4af37]">Growth Dashboard</p>
                    <h3 className="mt-4 text-3xl font-semibold">Premium Funnel System</h3>
                  </div>
                  <div className="rounded-full bg-[#d4af37] px-3 py-1 text-xs font-semibold text-black">LIVE</div>
                </div>
                <div className="mt-10 space-y-5">
                  {[92, 86, 78, 84].map((num, i) => (
                    <div key={i}>
                      <div className="mb-2 flex justify-between text-sm text-white/55">
                        <span>{["Traffic Quality", "Lead Intent", "Conversion Flow", "Ad Efficiency"][i]}</span>
                        <span>{num}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${num}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.1 }} className="h-2 rounded-full bg-[#d4af37]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-6 md:pb-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 text-center">
                <div className="text-3xl font-semibold text-[#d4af37]">{s.value}</div>
                <div className="mt-2 text-sm text-white/50">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Services</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">A full growth system.</h2>
            </div>
            <p className="max-w-md text-white/55">Strategy, creative, campaigns, landing pages and tracking — built to work together.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map(([num, title, text]) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: Number(num) * 0.04 }} whileHover={{ y: -8 }} className="group rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition hover:border-[#d4af37]/45 hover:bg-[#d4af37]/10">
                <div className="text-sm text-[#d4af37]">{num}</div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/55">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">SEO Specialist</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">SEO that brings buyers, not just visitors.</h2>
              <p className="mt-5 leading-7 text-white/58">
                We build SEO around search intent, technical structure and conversion. The goal is not just to rank — it is to attract people who are ready to enquire, book, or buy.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 p-5">
                  <div className="text-2xl font-semibold text-[#d4af37]">200+</div>
                  <div className="mt-1 text-sm text-white/50">Keywords targeted</div>
                </div>
                <div className="rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/10 p-5">
                  <div className="text-2xl font-semibold text-[#d4af37]">+320%</div>
                  <div className="mt-1 text-sm text-white/50">Organic growth potential</div>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              {seoPoints.map(([title, text], i) => (
                <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }} className="rounded-3xl border border-white/10 bg-black/30 p-6">
                  <h3 className="font-semibold text-[#d4af37]">{title}</h3>
                  <p className="mt-3 leading-7 text-white/58">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Our Process</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">From audit to scale.</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/55">A clear process keeps your marketing focused, measurable and easy to improve.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.map(([num, title, text], i) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: i * 0.07 }} whileHover={{ y: -6 }} className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <div className="absolute right-6 top-6 text-5xl font-semibold text-white/[0.04]">{num}</div>
                <div className="text-sm text-[#d4af37]">Step {num}</div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/55">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="rounded-[2rem] border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/12 via-white/[0.03] to-transparent p-8 md:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">AI-Enhanced Marketing</p>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">AI that improves performance — not just automation.</h2>
                <p className="mt-5 leading-7 text-white/58">
                  We use AI to move faster, test smarter and find opportunities hidden inside your campaigns. Strategy still leads the work — AI helps us execute with more precision.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {aiMarketing.map(([title, text], i) => (
                  <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.07 }} whileHover={{ y: -5 }} className="rounded-3xl border border-white/10 bg-black/25 p-6">
                    <div className="font-semibold text-[#d4af37]">{title}</div>
                    <p className="mt-3 text-sm leading-6 text-white/55">{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex items-center justify-center">
              <div className="relative grid h-36 w-36 place-items-center rounded-full border border-[#d4af37]/30 bg-black/45 shadow-[0_0_60px_rgba(212,175,55,0.12)] sm:h-48 sm:w-48">
                <div className="absolute inset-0 rounded-full bg-[#d4af37]/10 blur-2xl" />
                <div className="relative text-center leading-tight">
                  <div className="text-2xl font-semibold text-[#d4af37]">Adrian</div>
                  <div className="text-2xl font-semibold text-[#d4af37]">Chen</div>
                  <div className="mt-3 text-xs uppercase tracking-[0.28em] text-white/40">Founder</div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Founder-Led Strategy</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">Built by a performance marketer, not a typical agency salesperson.</h2>
              <p className="mt-6 leading-7 text-white/58">
                Be Easy Marketing is led by Adrian Chen, combining SEO, paid ads, UX thinking and landing page strategy into one clear growth system.
              </p>
              <p className="mt-4 leading-7 text-white/58">
                The focus is simple: make the brand feel premium, attract better leads, and turn marketing activity into measurable business results.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["SEO + Ads", "Full-funnel acquisition"],
                  ["UX Thinking", "Conversion-focused journeys"],
                  ["Premium Positioning", "Higher-value brand perception"],
                  ["Revenue Focus", "Built around outcomes"],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <div className="font-semibold text-[#d4af37]">{title}</div>
                    <div className="mt-1 text-sm text-white/50">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <div className="rounded-[2rem] border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/14 via-white/[0.03] to-transparent p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Proof of Growth</p>
            <h2 className="mt-4 text-4xl font-semibold">Results that sound like business, not agency fluff.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {proof.map((item) => (
                <div key={item.type} className="rounded-3xl border border-white/10 bg-black/35 p-7">
                  <div className="text-sm text-white/45">{item.type}</div>
                  <div className="mt-4 text-3xl font-semibold text-[#d4af37]">{item.result}</div>
                  <p className="mt-4 leading-7 text-white/58">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Why Choose Us</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {why.map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <h3 className="text-xl font-semibold text-[#d4af37]">{title}</h3>
                <p className="mt-4 leading-7 text-white/58">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </>
    </PageShell>
  );
}

function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-24">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">About Be Easy Marketing</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">We build marketing systems for brands that want to look premium and grow seriously.</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <p className="text-lg leading-8 text-white/62">Be Easy Marketing combines premium brand positioning, paid acquisition, landing page strategy and data tracking into one clear growth engine.</p>
          <p className="text-lg leading-8 text-white/62">Our belief is simple: marketing should not feel messy. When your offer, funnel and traffic are aligned, growth becomes easier to understand and easier to scale.</p>
        </div>
      </section>
    </PageShell>
  );
}

function FAQPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-6 md:py-24">
        <p className="text-center text-sm uppercase tracking-[0.35em] text-[#d4af37]">FAQ</p>
        <h1 className="mt-5 text-center text-4xl font-semibold sm:text-5xl">Questions before we grow?</h1>
        <div className="mt-12 space-y-4">
          {faqs.map(([q, a]) => (
            <div key={q} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="mt-3 leading-7 text-white/58">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export default function BeEasyMarketingLandingPage() {
  const [activeTab, setActiveTab] = useState("HOME");

  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 sm:py-5">
          <Logo />
          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:flex">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-sm transition ${activeTab === tab ? "bg-[#d4af37] text-black" : "text-white/55 hover:text-white"}`}
              >
                {tab === "ABOUT" ? "ABOUT US" : tab}
              </button>
            ))}
          </nav>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 pb-4 sm:hidden">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`min-w-fit rounded-full px-4 py-2 text-xs transition ${activeTab === tab ? "bg-[#d4af37] text-black" : "border border-white/10 text-white/60"}`}
            >
              {tab === "ABOUT" ? "ABOUT US" : tab}
            </button>
          ))}
        </nav>
      </header>

      {activeTab === "HOME" && <HomePage />}
      {activeTab === "ABOUT" && <AboutPage />}
      {activeTab === "FAQ" && <FAQPage />}

      <section className="mx-auto max-w-7xl px-5 py-14 text-center sm:px-6 md:py-20">
        <div className="rounded-[1.75rem] border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/18 via-white/[0.035] to-transparent p-7 sm:rounded-[2.5rem] md:p-16">
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Contact Me</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">Ready to make growth feel premium?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/60">Send a message and let’s discuss how Be Easy Marketing can turn your traffic, ads and landing pages into measurable sales growth.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="min-h-12 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition hover:bg-[#d4af37] sm:py-4 sm:text-base">WhatsApp</a>
            <a href={`tel:${PHONE_TEL}`} className="min-h-12 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium transition hover:border-[#d4af37] hover:text-[#d4af37] sm:py-4 sm:text-base">{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/40">© 2026 Be Easy Marketing. Premium digital growth studio.</footer>
    </main>
  );
}
