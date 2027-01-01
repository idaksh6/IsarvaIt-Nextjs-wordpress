"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  PenTool,
  LayoutTemplate,
  ShieldCheck,
  Gauge,
  Layers,
  FileText,
  Globe,
  Bot,
  Lock,
  Wrench,
  Cloud,
  Compass,
  Hammer,
  SearchCheck,
  Rocket,
} from "lucide-react";
import Link from "../../components/AppLink";
import ContactFormModal from "../../components/ContactFormModal";

/* ─── Scroll-reveal wrapper ───────────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`aid-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── Section heading ─────────────────────────────────────────────── */
function SectionHead({ eyebrow, title, intro, align = "center", dark = false }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl mb-12 lg:mb-16`}>
      <div
        className={`aid-eyebrow ${centered ? "justify-center" : ""} ${dark ? "aid-eyebrow-dark" : ""}`}
      >
        {eyebrow}
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] mb-4 ${dark ? "!text-white" : "text-gray-900"
          }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-base sm:text-lg leading-relaxed ${dark ? "text-emerald-50/80" : "text-gray-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

/* ─── FAQ item ────────────────────────────────────────────────────── */
function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-2xl border bg-white transition-all duration-300 ${open
        ? "border-emerald-300 shadow-[0_18px_40px_-20px_rgba(5,150,105,0.35)]"
        : "border-gray-200 hover:border-emerald-200"
        }`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 text-base sm:text-lg leading-snug">{question}</span>
        <span
          className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${open ? "bg-emerald-700 text-white rotate-45" : "bg-emerald-50 text-emerald-700"
            }`}
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
        </span>
      </button>
      <div className={`grid transition-all duration-500 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="px-5 sm:px-7 pb-6 text-gray-600 leading-relaxed text-[15px] sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────── */
export default function AIAssistedDevClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState("AI-Assisted Development Consultation");

  const openModal = (item = "AI-Assisted Development Consultation") => {
    setModalItem(item);
    setIsModalOpen(true);
  };

  const heroStats = [
    { value: "Faster", label: "from approved design to live pages" },
    { value: "100%", label: "editable by your own team" },
    { value: "Tested", label: "on every device before launch" },
  ];

  const pillars = [
    {
      icon: PenTool,
      title: "Faithful to your design",
      desc: "What your designer approved is what your visitors see. Layout, type and spacing carry through to the live site.",
    },
    {
      icon: Layers,
      title: "Easy for your team to run",
      desc: "Content lives in simple, guided editing screens. Updating a service, a project or a post never needs a developer.",
    },
    {
      icon: Gauge,
      title: "Quicker to market",
      desc: "Smart automation handles the repetitive groundwork so our engineers can focus on the decisions that shape quality.",
    },
    {
      icon: ShieldCheck,
      title: "Accountable by design",
      desc: "Senior engineers direct, review and sign off every release. Nothing reaches your visitors without a person approving it.",
    },
  ];

  const capabilities = [
    {
      icon: LayoutTemplate,
      title: "Design-to-website builds",
      desc: "Marketing sites, service pages, portfolios and landing pages turned into responsive WordPress websites from your approved designs.",
    },
    {
      icon: FileText,
      title: "Structured, editable content",
      desc: "Services, projects, team members and testimonials managed through tidy admin screens, not buried inside page layouts.",
    },
    {
      icon: Globe,
      title: "Built for search and speed",
      desc: "Clean markup, sensible page structure and lean assets, so the site loads quickly and is easy for search engines to understand.",
    },
    {
      icon: Bot,
      title: "AI-powered acceleration",
      desc: "We apply AI where it saves time and always under engineering supervision, so speed never costs you reliability.",
    },
  ];

  const journey = [
    {
      icon: Compass,
      step: "01",
      title: "Discover",
      desc: "We learn your goals, audience and content, then agree exactly what will be built and how success is judged.",
    },
    {
      icon: PenTool,
      step: "02",
      title: "Align",
      desc: "Your designs and our plan are matched up so every page, section and interaction is clear before building starts.",
    },
    {
      icon: Hammer,
      step: "03",
      title: "Build",
      desc: "Our team assembles the site with the right approach for each page type, with regular previews along the way.",
    },
    {
      icon: SearchCheck,
      step: "04",
      title: "Review",
      desc: "Pages are inspected on real devices and compared with the approved design. We fix before you ever see it.",
    },
    {
      icon: Rocket,
      step: "05",
      title: "Launch",
      desc: "You approve, we go live, and your team receives training and documentation to take over with confidence.",
    },
  ];

  const assurances = [
    { title: "Design approval", desc: "You confirm the direction before the full build begins." },
    { title: "Engineering review", desc: "A senior engineer inspects the work before it moves forward." },
    { title: "Release sign-off", desc: "Nothing goes live without your explicit go-ahead." },
  ];

  const outcomes = [
    "A website that looks exactly as designed",
    "Pages your team can edit with confidence",
    "Fast, secure and search-friendly foundations",
    "Clear documentation and a guided hand-over",
    "Training session for your content team",
    "Post-launch support options on request",
  ];

  const pilotSteps = [
    { num: "01", title: "Share your design", desc: "Show us a page you would like to see built." },
    { num: "02", title: "We build one page", desc: "A single, representative page, built to production standard." },
    { num: "03", title: "You review it", desc: "Judge the quality, the editing experience and the pace for yourself." },
    { num: "04", title: "Decide together", desc: "Continue to the full project only if it feels right." },
  ];

  const faqs = [
    {
      question: "What does AI-assisted development mean for my project?",
      answer:
        "It means our engineers use modern AI tooling to handle repetitive groundwork, so projects move faster. People still make every important decision about structure, security and quality, and a person approves every release.",
    },
    {
      question: "Is the result any less reliable than a traditional build?",
      answer:
        "No. Every project is planned, built, reviewed and tested by experienced engineers, and what you receive is standard WordPress that any competent developer can maintain. Speed is a benefit, not a compromise.",
    },
    {
      question: "Will we be able to edit the website ourselves?",
      answer:
        "Yes. Editable content is a core requirement, not an afterthought. We set up clear editing screens for the content you update most, and we train your team before hand-over.",
    },
    {
      question: "Do we need a finished design before we start?",
      answer:
        "Approved designs give the most accurate results, but they are not mandatory. If you are still shaping the idea, talk to us and we will help you decide the best starting point.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Timelines depend on the number of pages and the complexity of the content. We give you a clear schedule after the discovery conversation, and the pilot page helps you judge our pace first.",
    },
    {
      question: "Who owns the website and its code?",
      answer:
        "You do. You receive the full website, source and documentation, and you are never locked in to us or to any proprietary platform.",
    },
    {
      question: "Is my project information kept confidential?",
      answer:
        "Always. We are happy to sign an NDA before discussing your designs or business plans, and we treat everything you share as private.",
    },
    {
      question: "How do we get started?",
      answer:
        "Book a consultation or ask for a pilot page. Either way you will speak with a person from our team who will explain the next steps clearly.",
    },
  ];

  const otherServices = [
    { icon: LayoutTemplate, title: "WordPress Development", desc: "Custom themes, plugins and WooCommerce builds.", href: "/service/wordpress-development" },
    { icon: Globe, title: "Website Services", desc: "Custom websites, redesigns and responsive experiences.", href: "/service/website-services" },
    { icon: Bot, title: "AI & ML Consulting", desc: "Practical AI integrations and intelligent automation.", href: "/service/ai-ml-consulting" },
    { icon: Lock, title: "Cybersecurity Solutions", desc: "Assessments, hardening and compliance readiness.", href: "/service/cybersecurity-solutions" },
    { icon: Wrench, title: "Website Maintenance AMC", desc: "Updates, monitoring, backups and tuning.", href: "/service/website-maintenance-amc" },
    { icon: Cloud, title: "Cloud Services", desc: "Hosting, migration and infrastructure management.", href: "/service/cloud" },
  ];

  return (
    <>
      <style>{`
        .aid-page { background: #FDF8F2; }
        .aid-eyebrow {
          display: inline-flex; align-items: center; gap: .6rem;
          font-size: .75rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase;
          color: #047857; margin-bottom: 1rem;
        }
        .aid-eyebrow::before { content: ""; width: 28px; height: 1px; background: currentColor; }
        .aid-eyebrow-dark { color: #6ee7b7; }
        .aid-hero {
          background:
            radial-gradient(900px 500px at 85% -10%, rgba(16,185,129,.35), transparent 60%),
            radial-gradient(700px 500px at -10% 110%, rgba(132,204,22,.16), transparent 60%),
            linear-gradient(160deg, #04241a 0%, #06382a 55%, #052e22 100%);
        }
        .aid-grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%);
        }
        .aid-dark {
          background:
            radial-gradient(700px 400px at 90% 0%, rgba(16,185,129,.28), transparent 60%),
            linear-gradient(150deg, #04241a 0%, #06382a 60%, #052e22 100%);
        }
        .aid-gold-text {
          background: linear-gradient(90deg, #6ee7b7, #a3e635);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .aid-card {
          background: #fff; border: 1px solid rgba(16,185,129,.14); border-radius: 1.25rem;
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
        }
        .aid-card:hover {
          transform: translateY(-5px); border-color: rgba(16,185,129,.5);
          box-shadow: 0 24px 44px -24px rgba(5,150,105,.35);
        }
        .aid-icon {
          width: 3rem; height: 3rem; border-radius: .9rem; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, #ecfdf5, #d1fae5); color: #047857;
        }
        .aid-reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1); }
        .aid-reveal.is-visible { opacity: 1; transform: none; }
        @keyframes aid-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .aid-float { animation: aid-float 6s ease-in-out infinite; }
        .aid-line { background: linear-gradient(90deg, transparent, rgba(16,185,129,.5), transparent); height: 1px; }
        @media (max-width: 1023px) {
          .aid-page { text-align: center; }
          .aid-page .aid-eyebrow { justify-content: center; }
          .aid-page .aid-icon { margin-left: auto; margin-right: auto; }
          .aid-page .self-start { align-self: center; }
          .aid-page .aid-left, .aid-page .aid-left * { text-align: left; }
          .aid-page .aid-left .aid-eyebrow { justify-content: flex-start; }
          .aid-page .aid-journey-top { flex-direction: column; justify-content: center; gap: .6rem; margin-bottom: 1.1rem; }
          .aid-page .aid-journey-num { font-size: .75rem; font-weight: 700; letter-spacing: .2em; color: #6ee7b7; }
          .aid-page .aid-journey-num::before { content: "STEP "; }
          .aid-page .aid-hero nav { justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .aid-reveal { opacity: 1; transform: none; transition: none; }
          .aid-float { animation: none; }
        }
      `}</style>

      <div className="aid-page overflow-x-clip text-gray-900">
        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="aid-hero relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
          <div className="aid-grid-bg absolute inset-0 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-emerald-100/70 mb-8 lg:mb-10">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span aria-hidden>/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span aria-hidden>/</span>
              <span className="text-white font-medium">AI-Assisted Development</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="aid-eyebrow aid-eyebrow-dark">AI-Assisted Web Engineering</div>
                <h1 className="font-display text-[2.15rem] sm:text-5xl lg:text-[3.5rem] font-bold !text-white tracking-tight leading-[1.1] mb-6">
                  Your design, delivered as a live website <span className="aid-gold-text">in record time.</span>
                </h1>
                <p className="text-base sm:text-lg text-emerald-50/80 leading-relaxed mb-9 max-w-xl">
                  We pair experienced engineers with intelligent tooling to turn approved designs into polished,
                  editable WordPress websites, quicker than a traditional build and with the same care.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                  <button
                    type="button"
                    onClick={() => openModal("AI-Assisted Development Consultation")}
                    className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-8 py-4 text-base cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    Schedule a Consultation
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <a
                    href="#journey"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    See how it works
                  </a>
                </div>

                <dl className="grid grid-cols-3 gap-3 sm:gap-6 mt-12 pt-8 border-t border-white/15">
                  {heroStats.map((s) => (
                    <div key={s.value}>
                      <dt className="font-display text-xl sm:text-3xl font-bold text-white leading-tight">{s.value}</dt>
                      <dd className="text-[11px] sm:text-sm text-emerald-100/65 mt-1 leading-snug">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Visual */}
              <div className="lg:col-span-6 relative">
                <div className="absolute -inset-6 bg-emerald-400/20 blur-[70px] rounded-full pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
                  <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-100 border-b border-gray-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-3 text-[11px] text-gray-500 truncate">A live site we delivered</span>
                  </div>
                  <img
                    src="/Services/ai-assisted-development/trinaya-desktop-hero.webp"
                    alt="Homepage of a website delivered with AI-assisted development"
                    className="w-full h-auto block" width={1440} height={900} />
                </div>

                <div className="hidden md:block aid-float absolute -bottom-8 -left-6 w-[110px] lg:w-[130px] rounded-2xl overflow-hidden border-[5px] border-gray-900 bg-white shadow-2xl">
                  <img
                    src="/Services/ai-assisted-development/trinaya-mobile.png"
                    alt="The same website on a mobile phone"
                    className="w-full h-auto block" width={390} height={844} />
                </div>

                <div className="hidden sm:flex absolute -top-5 -right-3 items-center gap-2.5 bg-white rounded-xl px-4 py-2.5 shadow-xl">
                  <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Human-approved</div>
                    <div className="text-[11px] text-gray-500">before every release</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── PILLARS ──────────────────────────────────────────── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <Reveal>
              <SectionHead
                eyebrow="Why it matters"
                title="Speed that never compromises the finish."
                intro="Most fast builds look rushed. Ours are accelerated behind the scenes, so what reaches your visitors feels considered, consistent and complete."
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="aid-card p-7 h-full">
                    <div className="aid-icon mb-5"><p.icon className="w-6 h-6" /></div>
                    <h3 className="font-display text-lg font-bold text-gray-900 mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CAPABILITIES (visual split) ──────────────────────── */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal className="lg:col-span-5">
                <div className="relative">
                  <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-200/60 to-lime-200/40 blur-2xl" />
                  <div className="relative rounded-3xl overflow-hidden border border-emerald-200 shadow-2xl shadow-emerald-900/10">
                    <img
                      src="/ui_design_screen_hero_1773850368381.png"
                      alt="Approved website designs on a studio display"
                      className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover block" width={1200} height={800} />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-emerald-950/90 to-transparent">
                      <div className="text-xs font-bold uppercase tracking-[.18em] text-emerald-300">What we build</div>
                      <div className="text-white font-display font-semibold text-lg mt-1">Designs that become dependable websites</div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal>
                  <SectionHead
                    align="left"
                    eyebrow="What you get"
                    title="Everything a modern business website needs."
                  />
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {capabilities.map((c, i) => (
                    <Reveal key={c.title} delay={i * 80}>
                      <div className="aid-card p-6 h-full">
                        <div className="aid-icon mb-4"><c.icon className="w-6 h-6" /></div>
                        <h3 className="font-display text-lg font-bold text-gray-900 mb-2">{c.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── JOURNEY ──────────────────────────────────────────── */}
        <section id="journey" className="aid-dark py-20 lg:py-28 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <Reveal>
              <SectionHead
                dark
                eyebrow="The journey"
                title="A clear path from idea to launch."
                intro="Five simple stages, with you informed and in control at every one."
              />
            </Reveal>

            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {journey.map((s, i) => (
                <Reveal key={s.step} delay={i * 90}>
                  <div className="relative h-full rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-sm p-6 hover:bg-white/[0.09] hover:border-emerald-300/40 transition-colors">
                    <div className="aid-journey-top flex items-center justify-between mb-5">
                      <span className="w-11 h-11 rounded-xl bg-emerald-400/15 text-emerald-300 flex items-center justify-center">
                        <s.icon className="w-5 h-5" />
                      </span>
                      <span className="aid-journey-num font-display text-3xl font-bold text-white/20">{s.step}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold !text-white mb-2">{s.title}</h3>
                    <p className="text-sm text-emerald-50/75 leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SHOWCASE ─────────────────────────────────────────── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <div className="aid-eyebrow">Delivered work</div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-gray-900 mb-4">
                    Trinaya Group, live and managed by its own team.
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                    A land-development and construction brand needed a refined, easy-to-update website. It now runs
                    on a polished, responsive build whose services, projects and blog its team manages without us.
                  </p>
                </div>
                <a
                  href="https://trinayagroup.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm transition-colors"
                >
                  Visit the live site
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <Reveal className="lg:col-span-8 lg:h-full">
                <div className="flex flex-col lg:h-full rounded-2xl overflow-hidden border border-emerald-200 bg-white shadow-xl shadow-emerald-900/5">
                  <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-100 border-b border-gray-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-3 text-[11px] text-gray-500 truncate">trinayagroup.com</span>
                  </div>
                  <img
                    src="/Services/ai-assisted-development/trinaya-desktop-services.webp"
                    alt="Services and blog sections of the Trinaya Group website"
                    className="w-full h-auto block lg:flex-1 lg:min-h-0 lg:object-cover lg:object-top" width={1440} height={900} />
                </div>
              </Reveal>

              <Reveal className="lg:col-span-4 lg:h-full" delay={120}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 items-start">
                  <div className="rounded-3xl overflow-hidden border-[5px] border-gray-900 bg-white shadow-2xl w-full max-w-[220px] mx-auto">
                    <img
                      src="/Services/ai-assisted-development/trinaya-mobile.png"
                      alt="Trinaya Group website on a mobile phone"
                      className="w-full h-auto block" width={390} height={844} />
                  </div>
                  <div className="aid-card p-6">
                    <div className="text-xs font-bold uppercase tracking-[.18em] text-emerald-700 mb-4">The outcome</div>
                    <ul className="space-y-3 aid-left">
                      {[
                        "Elegant, responsive design on every screen",
                        "Home, About, Services, Projects and Blog, all editable",
                        "Quick contact via WhatsApp and enquiry forms",
                        "Handed over with training for the in-house team",
                      ].map((t) => (
                        <li key={t} className="flex items-start gap-3 text-sm text-gray-700">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ─── HUMAN CONTROL + HANDOVER ─────────────────────────── */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <Reveal className="lg:col-span-6">
              <div className="aid-dark h-full rounded-3xl p-7 sm:p-10 text-white">
                <div className="aid-eyebrow aid-eyebrow-dark">People in charge</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold !text-white leading-tight mb-3">
                  Assisted by AI. Accountable to people.
                </h3>
                <p className="text-emerald-50/80 text-[15px] sm:text-base leading-relaxed mb-7">
                  Automation never replaces judgement. You and our engineers approve the work at three clear moments.
                </p>
                <div className="space-y-3 aid-left">
                  {assurances.map((a, i) => (
                    <div key={a.title} className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4">
                      <span className="w-9 h-9 rounded-lg bg-emerald-400/15 text-emerald-300 font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      <div>
                        <div className="font-semibold text-white">{a.title}</div>
                        <div className="text-sm text-emerald-50/70 mt-0.5">{a.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={100}>
              <div className="aid-card h-full p-7 sm:p-10">
                <div className="aid-eyebrow">On hand-over</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
                  A website you fully own and can confidently run.
                </h3>
                <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed mb-7">
                  No lock-in, no mystery. You get the finished site and everything your team needs to look after it.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 aid-left">
                  {outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── PILOT ────────────────────────────────────────────── */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <Reveal>
              <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-white to-emerald-50/70 p-7 sm:p-12 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div className="max-w-xl">
                    <div className="aid-eyebrow">Try it first</div>
                    <h3 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
                      Start with a single pilot page.
                    </h3>
                    <p className="text-gray-600 mt-3">Experience our quality and pace on your own content, with no large commitment.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("AI-Assisted Development Pilot Page")}
                    className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-7 py-3.5 text-sm cursor-pointer self-start md:self-auto"
                  >
                    Request a Pilot Page
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {pilotSteps.map((s) => (
                    <div key={s.num} className="rounded-2xl bg-white border border-emerald-100 p-5">
                      <span className="font-display text-3xl font-bold text-emerald-600">{s.num}</span>
                      <h4 className="font-display text-base font-bold text-gray-900 mt-2 mb-1.5">{s.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── FAQ ──────────────────────────────────────────────── */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-3xl mx-auto px-5 sm:px-6">
            <Reveal>
              <SectionHead eyebrow="Questions" title="Good to know before you begin." />
            </Reveal>
            <div className="space-y-3.5 aid-left">
              {faqs.map((f) => (
                <FAQItem key={f.question} question={f.question} answer={f.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── FINAL CTA ────────────────────────────────────────── */}
        <section className="aid-hero relative py-20 lg:py-28 overflow-hidden">
          <div className="aid-grid-bg absolute inset-0 pointer-events-none" />
          <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10 text-center">
            <div className="aid-eyebrow aid-eyebrow-dark justify-center">Let&rsquo;s talk</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold !text-white tracking-tight leading-[1.15] mb-5">
              Ready to see your design <span className="aid-gold-text">go live?</span>
            </h2>
            <p className="text-base sm:text-lg text-emerald-50/80 leading-relaxed mb-9 max-w-2xl mx-auto">
              Tell us about your project. We will set up a short discovery call, sign an NDA if you need one, and
              come back with a clear plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
              <button
                type="button"
                onClick={() => openModal("AI-Assisted Development Consultation")}
                className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-9 py-4 text-base cursor-pointer inline-flex items-center justify-center gap-2"
              >
                Schedule a Consultation
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>

        {/* ─── OTHER SERVICES ───────────────────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="aid-eyebrow">Explore</div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900">Other Isarva services</h2>
              </div>
              <Link href="/services" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1.5">
                View all services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((s) => (
                <Link key={s.href} href={s.href} className="aid-card p-6 flex flex-col items-center lg:flex-row lg:items-start gap-4 group">
                  <span className="aid-icon flex-shrink-0"><s.icon className="w-5 h-5" /></span>
                  <div>
                    <h3 className="font-display text-base font-bold text-gray-900 group-hover:text-emerald-700 transition-colors mb-1">{s.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          preSelectedType="services"
          preSelectedItem={modalItem}
        />
      </div>
    </>
  );
}
