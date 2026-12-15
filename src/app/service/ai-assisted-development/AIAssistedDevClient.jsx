"use client";

import { useState, useEffect, useRef } from "react";
import Link from "../../components/AppLink";
import ContactFormModal from "../../components/ContactFormModal";

/* ─── Scroll-Reveal Animation Wrapper ─────────────────────────────── */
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`ai-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── FAQ Accordion Item ──────────────────────────────────────────── */
function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open
          ? "border-emerald-400 shadow-lg shadow-emerald-50 bg-emerald-50/20"
          : "border-gray-200 bg-white hover:border-emerald-200"
        }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-bold text-gray-900 text-base lg:text-lg leading-snug">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${open
              ? "bg-emerald-600 text-white rotate-45 shadow-md shadow-emerald-500/30"
              : "bg-gray-100 text-gray-500"
            }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="px-6 pb-6 text-gray-600 leading-relaxed text-sm lg:text-base border-t border-gray-100 pt-4">
          {answer}
        </div>
      </div>
    </div>
  );
}

/* ─── Main AI-Assisted Development Component ──────────────────────── */
export default function AIAssistedDevClient() {
  const [activeProcess, setActiveProcess] = useState(0);
  const [activePipeline, setActivePipeline] = useState(0);
  const [activeApproach, setActiveApproach] = useState(null);
  const [activeViewport, setActiveViewport] = useState(4);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState("AI-Assisted Development Consultation");

  const handleOpenModal = (itemName = "AI-Assisted Development Consultation") => {
    setModalItem(itemName);
    setIsModalOpen(true);
  };

  const processStages = [
    {
      step: "01",
      title: "Implementation Brief & Shared Rules",
      shortTitle: "Brief & Rules",
      icon: "📋",
      tagline: "Every project starts with a clear brief—before any code is written.",
      description:
        "We capture page structure, design references, content behavior, and acceptance criteria upfront. A shared CLAUDE.md rules file keeps communication, design tokens, safety, and definition-of-done aligned across every session.",
      bullets: [
        "Scope & page inventory, user journeys, and required integrations",
        "Content & editing model: what is dynamic, repeatable, or editor-managed",
        "Design & quality criteria: Figma links, responsive rules, browser matrix",
        "Shared project rules covering escaping, validation, and release checks",
      ],
      highlight: "Scope changes are recorded first, then reflected in the plan and implementation.",
    },
    {
      step: "02",
      title: "Figma MCP & Right-Fit Architecture",
      shortTitle: "Figma MCP",
      icon: "🎨",
      tagline: "Connect Figma directly to the development workflow—not just screenshots.",
      description:
        "Model Context Protocol (MCP) gives our coding agent direct access to Figma frames, layers, dimensions, spacing, colors, typography, and approved assets—then pairs them with the right WordPress architecture.",
      bullets: [
        "Read exact design context: frames, tokens, spacing, and component structure",
        "Retrieve approved images, icons, and visual references directly from source",
        "Choose Custom Theme, ACF + Dynamic Templates, Core Blocks, or Hybrid",
        "Map every design section to reusable PHP components and structured fields",
      ],
      highlight: "Architecture follows the project brief—never forcing every site into blocks-only.",
    },
    {
      step: "03",
      title: "Multi-Agent Build in Real Local WordPress",
      shortTitle: "Agent Build",
      icon: "⚙️",
      tagline: "A real WordPress environment—not a static mock-up.",
      description:
        "Specialist agent roles collaborate against your actual local PHP, database, WP-CLI, and theme files. Instead of generic prompts, the team loads task-specific WordPress playbooks for consistent, maintainable output.",
      bullets: [
        "Local WordPress + WP-CLI for pages, media, options, and repeatable setup",
        "5 specialist roles: Planner, Coder, Designer, Tester, and Reviewer",
        "Task-specific skills: wp-theme-development, acf-dynamic-content, figma-to-wordpress",
        "Clean functions.php, scoped CSS, accessible markup, and WordPress standards",
      ],
      highlight: "AI accelerates implementation; engineering judgement decides how the site is built.",
    },
    {
      step: "04",
      title: "Browser Verification, Quality Gates & Handover",
      shortTitle: "QA & Handover",
      icon: "🔍",
      tagline: "We test the rendered website—not just the code.",
      description:
        "Every page is opened in a real browser across 5 key viewports and compared against the approved Figma design. Nothing is marked done until it passes WordPress, browser console, accessibility, performance, SEO, and security gates.",
      bullets: [
        "5-viewport responsive matrix: 375 px, 768 px, 1024 px, 1280 px, and 1440 px",
        "Interactive checks: navigation, tabs, accordions, forms, and editor usability",
        "Quality gates: PHP checks, zero console errors, Core Web Vitals, and escaping",
        "Human sign-off plus full theme source, ACF docs, and QA handover package",
      ],
      highlight: "AI proposes and accelerates. Our engineers and your team review, approve, and own the release.",
    },
  ];

  const principles = [
    {
      num: "01",
      title: "Design-Led Fidelity",
      desc: "Start from approved Figma frames and real measurements—preserving typography, spacing, and visual intent.",
    },
    {
      num: "02",
      title: "Content-Aware Modeling",
      desc: "Model repeatable content, relationships, and editor workflows before writing a single template.",
    },
    {
      num: "03",
      title: "Right-Fit Architecture",
      desc: "Use custom themes, ACF dynamic fields, core WordPress blocks, or a hybrid based on project needs.",
    },
    {
      num: "04",
      title: "Quality Built In",
      desc: "Test functionality, responsiveness, accessibility, security, and performance in a real browser.",
    },
  ];

  const buildApproaches = [
    {
      num: "01",
      title: "Custom Theme",
      desc: "Purpose-built PHP templates, reusable header/footer/section parts, scoped CSS, and full design control.",
      bestFor: "Bespoke layouts & shared components",
    },
    {
      num: "02",
      title: "ACF-Powered Content",
      desc: "Structured field groups, repeaters, flexible sections, and global options so clients edit content—not code.",
      bestFor: "Structured & repeatable sections",
    },
    {
      num: "03",
      title: "WordPress Blocks",
      desc: "Core blocks, curated patterns, and block styles where native Gutenberg editorial flexibility is the best fit.",
      bestFor: "Editorial & blog publishing",
    },
    {
      num: "04",
      title: "Hybrid Delivery",
      desc: "Combine custom theme templates, ACF structured data, and native blocks on the same site where each excels.",
      bestFor: "Different needs per page type",
    },
  ];

  const mixMatrix = [
    {
      pageType: "Marketing landing page",
      implementation: "Custom theme + ACF",
      why: "Pixel-accurate layout with structured editable sections",
    },
    {
      pageType: "News / blog",
      implementation: "WordPress editor + blocks",
      why: "Editorial teams can compose and format content freely",
    },
    {
      pageType: "Services catalogue",
      implementation: "Custom post type + ACF",
      why: "Consistent fields, taxonomy, and reusable templates",
    },
    {
      pageType: "Global site settings",
      implementation: "ACF Options",
      why: "One update flows across the entire website",
    },
  ];

  const agentRoles = [
    {
      num: "01",
      role: "Planner",
      desc: "Turns the implementation brief into a clear page-by-page build plan.",
    },
    {
      num: "02",
      role: "Coder",
      desc: "Builds templates, ACF structures, components, styles, and integrations.",
    },
    {
      num: "03",
      role: "Designer",
      desc: "Audits visual fidelity, spacing, typography, and responsive layouts against Figma.",
    },
    {
      num: "04",
      role: "Tester",
      desc: "Verifies pages, links, forms, interactions, and browser console output.",
    },
    {
      num: "05",
      role: "Reviewer",
      desc: "Reviews security, output escaping, code quality, and project hygiene.",
    },
  ];

  const wordPressSkills = [
    { name: "wp-theme-development", desc: "Theme architecture, templates, hooks, and reusable components" },
    { name: "acf-dynamic-content", desc: "Field groups, flexible content, options, and dynamic rendering" },
    { name: "figma-to-wordpress", desc: "Design inspection, component mapping, and responsive implementation" },
    { name: "wp-local-verify", desc: "WP-CLI, PHP checks, routes, editor, and browser validation" },
    { name: "wp-design-audit", desc: "Visual comparison, spacing, typography, and responsive review" },
    { name: "wp-quality-launch", desc: "Accessibility, performance, SEO, security, and release readiness" },
  ];

  const viewports = [
    {
      size: "375 px",
      label: "Mobile",
      focus: "Touch targets, hamburger menu, stacked cards, zero horizontal overflow, and readable font scaling.",
    },
    {
      size: "768 px",
      label: "Tablet",
      focus: "2-column grid transitions, tablet navigation alignment, image aspect ratios, and spacing balance.",
    },
    {
      size: "1024 px",
      label: "Small desktop",
      focus: "Intermediate CSS breakpoints, header link wrapping, sidebar/content proportions, and hover states.",
    },
    {
      size: "1280 px",
      label: "Desktop",
      focus: "Full desktop layout fidelity, interactive tabs/accordions, form validation, and console error checks.",
    },
    {
      size: "1440 px",
      label: "Wide desktop",
      focus: "Side-by-side comparison against approved Figma frames, container max-widths, and hero proportions.",
    },
  ];

  const qualityGates = [
    { icon: "⚡", title: "WordPress & PHP", desc: "Pages, settings, media, routes, syntax, and zero PHP warnings" },
    { icon: "🖥️", title: "Browser", desc: "No broken layouts, failed interactions, or blocking console errors" },
    { icon: "♿", title: "Accessibility", desc: "Semantic headings, alt text, contrast, keyboard & focus states" },
    { icon: "🚀", title: "Performance", desc: "Image optimization, script & font loading, Core Web Vitals" },
    { icon: "🔎", title: "SEO", desc: "Metadata, indexability, structured data, and social sharing" },
    { icon: "🔒", title: "Security", desc: "Output escaping, input validation, permissions, and secrets handling" },
  ];

  const clientOutcomes = [
    { title: "On-brand experience", desc: "A close match to the approved Figma design across all screen sizes." },
    { title: "Flexible editing", desc: "ACF fields, blocks, or a combination tailored to your content team." },
    { title: "Maintainable code", desc: "Reusable theme components and a clean, standard WordPress structure." },
    { title: "Verified delivery", desc: "Browser-tested layouts, working interactions, and documented QA." },
  ];

  const handoverItems = [
    "WordPress theme and project source",
    "Page and template inventory",
    "ACF field structure and content guidance",
    "Design references and implementation decisions",
    "Reusable components and block patterns",
    "Editor walkthrough for your content team",
    "QA notes, screenshots, and known limitations",
    "Deployment, environment, and release checklist",
  ];

  const pilotSteps = [
    {
      num: "01",
      title: "Walkthrough",
      desc: "Review your Figma design, content model, and existing WordPress setup.",
    },
    {
      num: "02",
      title: "Pilot Page",
      desc: "Build one representative page using the best-fit theme, ACF, and block approach.",
    },
    {
      num: "03",
      title: "Browser Review",
      desc: "Compare the rendered page against Figma and verify across all key viewports.",
    },
    {
      num: "04",
      title: "Handover",
      desc: "Share the editable page, implementation notes, and documented QA findings.",
    },
  ];

  const faqs = [
    {
      question: "What is AI-assisted development?",
      answer:
        "AI-assisted development uses modern AI coding agents and connected design tools (like Figma MCP) to accelerate architecture planning, template creation, styling, and testing. Experienced human engineers remain responsible for architectural decisions, security, browser QA, deployment, and long-term maintainability.",
    },
    {
      question: "Is AI-assisted development the same as “vibe coding”?",
      answer:
        "No. Raw 'vibe coding' relies on unguided prompts and often produces fragile, insecure, or uneditable code. At Isarva Infotech, every build follows a written implementation brief, shared project rules (CLAUDE.md), task-specific WordPress playbooks, independent specialist agent reviews, and human sign-off before release.",
    },
    {
      question: "Why don’t you force every WordPress site into a blocks-only approach?",
      answer:
        "Different page types have different needs. Marketing landing pages often need pixel-accurate custom theme templates with structured ACF fields, while blogs and news sections thrive in the native Gutenberg block editor. We choose Custom Theme, ACF, Core Blocks, or a Hybrid approach per page type.",
    },
    {
      question: "How does Figma MCP improve design accuracy?",
      answer:
        "Instead of guessing spacing or typography from flat screenshots, Figma MCP lets our development workflow read exact frame dimensions, layout structure, colors, font rules, and approved assets directly from Figma—and then verify the rendered page side-by-side in a browser.",
    },
    {
      question: "What happens during browser testing and quality gates?",
      answer:
        "We test the rendered website—not just the code—across 375 px, 768 px, 1024 px, 1280 px, and 1440 px viewports. We check visual alignment, responsive wrapping, interactive controls, browser console errors, PHP warnings, accessibility, Core Web Vitals, SEO metadata, and output escaping.",
    },
    {
      question: "Is AI-generated code secure and maintainable?",
      answer:
        "Only when governed by strict engineering standards. Our Reviewer role and quality gates enforce WordPress output escaping, input validation, proper permissions, dependency hygiene, and modular PHP template parts—so your team gets clean, standard WordPress code with zero vendor lock-in.",
    },
    {
      question: "Do humans still review and approve the work?",
      answer:
        "Yes. AI-assisted does not mean unattended. Humans retain full control at three critical gates: Design Sign-Off (before full build), Implementation Review (before merge), and Production Release (after final QA checks).",
    },
    {
      question: "What is included in the final handover?",
      answer:
        "You receive the complete WordPress theme and project source, page & template inventory, ACF field documentation, reusable components/patterns, QA screenshots and notes, deployment instructions, and a live editor walkthrough for your team.",
    },
    {
      question: "How can we get started or test the workflow?",
      answer:
        "The best way is a focused Pilot Page. We walk through your Figma design and content model, build one representative page in WordPress, verify it across all viewports against Figma, and hand over the editable page and QA report.",
    },
  ];

  const otherServices = [
    {
      icon: "📝",
      title: "WordPress Development",
      desc: "Custom themes, plugins, WooCommerce, and enterprise WordPress engineering.",
      href: "/service/wordpress-development",
    },
    {
      icon: "🌐",
      title: "Website Services",
      desc: "High-converting custom websites, redesigns, and responsive web experiences.",
      href: "/service/website-services",
    },
    {
      icon: "🤖",
      title: "AI & ML Consulting",
      desc: "Custom AI integrations, intelligent automation, and data-driven workflows.",
      href: "/service/ai-ml-consulting",
    },
    {
      icon: "🛡️",
      title: "Cybersecurity Solutions",
      desc: "VAPT assessments, application hardening, and DPDP compliance readiness.",
      href: "/service/cybersecurity-solutions",
    },
    {
      icon: "🛠️",
      title: "Website Maintenance AMC",
      desc: "Ongoing updates, security monitoring, backups, and performance tuning.",
      href: "/service/website-maintenance-amc",
    },
    {
      icon: "☁️",
      title: "Cloud Services",
      desc: "Scalable cloud hosting, migrations, monitoring, and infrastructure management.",
      href: "/service/cloud",
    },
  ];

  return (
    <>
      <style>{`
        .ai-hero-bg {
          background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 45%, #f0fdfa 100%);
        }
        .ai-shimmer-title {
          background: linear-gradient(90deg, #059669, #10b981, #0d9488, #059669);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ai-shine 5s linear infinite;
        }
        @keyframes ai-shine {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes ai-float-1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes ai-float-2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        .ai-float-1 { animation: ai-float-1 5s ease-in-out infinite; }
        .ai-float-2 { animation: ai-float-2 6s ease-in-out infinite; }
        .ai-card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .ai-card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(16, 185, 129, 0.12);
          border-color: #10b981;
        }
        .ai-tab-pill {
          transition: all 0.25s ease;
          border: 2px solid transparent;
        }
        .ai-tab-pill.active {
          background: linear-gradient(135deg, #059669, #0d9488);
          color: #ffffff;
          box-shadow: 0 8px 24px rgba(16, 185, 129, 0.32);
        }
        .ai-tab-pill:not(.active) {
          background: #ffffff;
          border-color: #e5e7eb;
          color: #4b5563;
        }
        .ai-tab-pill:not(.active):hover {
          border-color: #10b981;
          color: #059669;
          background: #f0fdf4;
        }
        .ai-dark-banner {
          background: linear-gradient(135deg, #06281c 0%, #0b3b28 45%, #064e3b 80%, #083344 100%);
        }
        .ai-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ai-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes ai-fade-swap {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ai-fade-swap {
          animation: ai-fade-swap 0.35s ease-out;
        }
      `}</style>

      <div className="bg-white overflow-hidden text-gray-900">
        {/* ─── 1. HERO SECTION ─────────────────────────────────────── */}
        <section className="ai-hero-bg relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-emerald-200/50 rounded-full blur-[110px]" />
            <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-teal-200/45 rounded-full blur-[95px] translate-x-1/4" />
            <svg className="absolute inset-0 w-full h-full opacity-[0.045]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hero-ai-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#10B981" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-ai-grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-8">
              <Link href="/" className="hover:text-emerald-600 transition-colors font-medium">
                Home
              </Link>
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <Link href="/services" className="hover:text-emerald-600 transition-colors font-medium">
                Services
              </Link>
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-emerald-700 font-semibold">AI-Assisted Development</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-emerald-100/90 text-emerald-800 font-bold text-xs sm:text-sm mb-6 border border-emerald-200 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                  </span>
                  AI-Assisted WordPress & Web Engineering
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.12] mb-6">
                  Turn Figma Designs Into{" "}
                  <span className="ai-shimmer-title block sm:inline">
                    Production Websites Faster.
                  </span>
                </h1>

                <p className="text-base lg:text-lg text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                  AI is changing how software and WordPress sites are built. By combining{" "}
                  <strong className="text-gray-900">Figma MCP</strong>, coordinated specialist AI agents, and{" "}
                  <strong className="text-gray-900">experienced human engineering</strong>, Isarva Infotech delivers pixel-accurate, editable, and browser-tested websites—without the fragility of raw &ldquo;vibe coding&rdquo;.
                </p>

                {/* Workflow Stage Pills */}
                <div className="flex flex-wrap gap-2.5 mb-9 justify-center lg:justify-start">
                  {["01 Plan", "02 Design", "03 Build", "04 Test", "05 Review"].map((stage) => (
                    <span
                      key={stage}
                      className="px-4 py-1.5 rounded-full text-emerald-800 text-xs sm:text-sm font-bold bg-white/95 border border-emerald-200 shadow-sm"
                    >
                      {stage}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start items-center">
                  <button
                    onClick={() => handleOpenModal("AI-Assisted Development Consultation")}
                    className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-8 py-4 text-base cursor-pointer shadow-lg hover:shadow-orange-500/25 transition-all"
                  >
                    Schedule a Consultation
                    <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <a
                    href="#process-workflow"
                    className="inline-flex items-center gap-2 px-7 py-4 text-base font-bold text-gray-800 bg-white border-2 border-emerald-300/80 rounded-xl hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50 transition-all duration-300 shadow-sm"
                  >
                    Explore Our Workflow
                  </a>
                </div>
              </div>

              {/* Right Visual: Coordinated Workspace Card */}
              <div className="lg:col-span-5 relative mt-6 lg:mt-0">
                <div className="absolute -inset-4 bg-gradient-to-br from-emerald-400/25 to-teal-400/25 blur-[60px] rounded-full pointer-events-none" />

                {/* Floating Badge Top Right */}
                <div className="hidden sm:flex ai-float-1 absolute -top-5 -right-3 z-20 bg-white/95 backdrop-blur-md border border-emerald-200 rounded-2xl px-4 py-2.5 shadow-xl items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                    🎨
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-gray-900">Figma MCP Live</div>
                    <div className="text-[11px] text-emerald-700 font-semibold">Exact tokens & frames</div>
                  </div>
                </div>

                {/* Main Workspace Card */}
                <div className="relative z-10 bg-white rounded-3xl border border-emerald-200/80 shadow-2xl shadow-emerald-900/10 p-6 sm:p-7">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Isarva Delivery Pipeline
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Real Local WP
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { icon: "📄", title: "CLAUDE.md + Brief", sub: "Shared rules, scope & acceptance criteria", badge: "Aligned", detail: "Captures page inventory, content behavior, and safety rules before code begins." },
                      { icon: "🔌", title: "Figma MCP Context", sub: "Frames, spacing, typography & assets", badge: "Synced", detail: "Reads exact design tokens, dimensions, and assets directly from Figma." },
                      { icon: "🤖", title: "5 Specialist Agents", sub: "Planner · Coder · Designer · Tester · Reviewer", badge: "Active", detail: "Independent roles implement, inspect visuals, test interactions, and audit security." },
                      { icon: "🧱", title: "Right-Fit WordPress", sub: "Custom Theme · ACF · Blocks · Hybrid", badge: "Modular", detail: "Selects the ideal WordPress architecture per page type—never forcing blocks-only." },
                      { icon: "🖥️", title: "5-Viewport Browser QA", sub: "375px to 1440px visual & console checks", badge: "Verified", detail: "Tests rendered pages in a real browser across all 5 breakpoints before sign-off." },
                    ].map((row, idx) => {
                      const isSelected = activePipeline === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActivePipeline(idx)}
                          className={`w-full text-left p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${isSelected
                              ? "bg-emerald-50 border-emerald-400 shadow-sm"
                              : "bg-emerald-50/40 border-emerald-100 hover:border-emerald-300"
                            }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="w-9 h-9 rounded-xl bg-white border border-emerald-100 flex items-center justify-center text-base shadow-sm">
                                {row.icon}
                              </span>
                              <div>
                                <div className="text-sm font-bold text-gray-900">{row.title}</div>
                                <div className="text-xs text-gray-500">{row.sub}</div>
                              </div>
                            </div>
                            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full flex-shrink-0 transition-colors ${isSelected ? "bg-emerald-700 text-white" : "bg-emerald-600 text-white"
                              }`}>
                              {row.badge}
                            </span>
                          </div>
                          {isSelected && (
                            <div className="mt-2.5 pt-2.5 border-t border-emerald-200/70 text-xs text-emerald-900 font-medium ai-fade-swap">
                              {row.detail}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Floating Badge Bottom Left */}
                <div className="hidden sm:flex ai-float-2 absolute -bottom-5 -left-4 z-20 bg-white/95 backdrop-blur-md border border-emerald-200 rounded-2xl px-4 py-2.5 shadow-xl items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-sm">
                    ✅
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-gray-900">Human-Approved</div>
                    <div className="text-[11px] text-gray-600 font-medium">Design · Code · Release</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 2. DELIVERY PRINCIPLES (WHY NOT VIBE CODING) ────────── */}
        <section className="py-16 lg:py-22 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                  Our Delivery Principles
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                  Design Fidelity and Maintainability Are Both Non-Negotiable.
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  AI accelerates implementation, but production-ready websites still require experienced engineering judgement, structured content modeling, and real browser verification.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <Reveal className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-emerald-200 bg-emerald-50/40 shadow-lg flex flex-col">
                  <div className="relative h-[260px] sm:h-[290px]">
                    <img
                      src="/agency_hero_laptop_1773849789513.png"
                      alt="Clean modern website rendered on a studio laptop"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-5 bg-white border-t border-emerald-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        Design-Led Engineering
                      </div>
                      <div className="text-sm font-bold text-gray-900 mt-0.5">
                        Pixel-accurate themes, editable content
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex-shrink-0">
                      Production Ready
                    </span>
                  </div>
                </div>
              </Reveal>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {principles.map((p, idx) => (
                  <Reveal key={p.num} delay={idx * 80} className="h-full">
                    <div className="h-full ai-card-hover rounded-2xl p-6 bg-emerald-50/40 border border-emerald-100 flex flex-col">
                      <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-4 shadow-sm">
                        {p.num}
                      </span>
                      <h3 className="text-lg font-black text-gray-900 mb-2">{p.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── 3. OUR AI-ASSISTED DEVELOPMENT PROCESS (INTERACTIVE) ─── */}
        <section id="process-workflow" className="py-16 lg:py-24 bg-gray-50/70 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                What We Do
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Our AI-Assisted Development Process
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                A repeatable, browser-verified sequence that keeps Figma design, WordPress architecture, and QA connected end to end.
              </p>
            </div>

            {/* Process Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {processStages.map((stage, idx) => (
                <button
                  key={stage.step}
                  onClick={() => setActiveProcess(idx)}
                  className={`ai-tab-pill px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 cursor-pointer ${activeProcess === idx ? "active" : ""
                    }`}
                >
                  <span>{stage.icon}</span>
                  <span>
                    {stage.step}. {stage.shortTitle}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Stage Detail Card */}
            <div key={activeProcess} className="ai-fade-swap bg-white rounded-3xl border border-emerald-200/80 shadow-xl shadow-emerald-900/5 p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs mb-4">
                    Stage {processStages[activeProcess].step}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
                    {processStages[activeProcess].title}
                  </h3>
                  <p className="text-emerald-700 font-bold text-base mb-4">
                    {processStages[activeProcess].tagline}
                  </p>
                  <p className="text-gray-600 text-base leading-relaxed mb-6">
                    {processStages[activeProcess].description}
                  </p>
                  <div className="p-4 rounded-2xl bg-emerald-700 text-white font-semibold text-sm sm:text-base">
                    {processStages[activeProcess].highlight}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-6 space-y-3.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2">
                      Key Deliverables & Checks
                    </div>
                    {processStages[activeProcess].bullets.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-sm text-gray-700 font-medium leading-snug">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 4. ARCHITECTURE CHOICE & THE RIGHT MIX ────────────── */}
        <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                WordPress Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                One Workflow. Multiple WordPress Build Approaches.
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                We choose the right implementation for each page type—never forcing every project into a rigid blocks-only setup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
              {buildApproaches.map((item, idx) => {
                const isSelected = activeApproach === idx;
                return (
                  <Reveal key={item.num} delay={idx * 80} className="h-full">
                    <button
                      type="button"
                      onClick={() => setActiveApproach(isSelected ? null : idx)}
                      className={`w-full h-full text-left ai-card-hover rounded-2xl p-6 border flex flex-col justify-between cursor-pointer transition-all ${isSelected
                          ? "bg-emerald-50 border-emerald-500 shadow-lg shadow-emerald-500/10"
                          : "bg-gray-50/70 border-gray-200"
                        }`}
                    >
                      <div>
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm mb-4">
                          {item.num}
                        </span>
                        <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                      </div>
                      <div className="pt-3 border-t border-gray-200 text-xs font-bold text-emerald-700 flex items-center justify-between gap-2">
                        <span>Best for: {item.bestFor}</span>
                        <span className="text-[11px] underline">{isSelected ? "Clear" : "Highlight"}</span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Right Mix Table */}
            <Reveal>
              <div className="rounded-3xl border border-emerald-200 overflow-hidden shadow-lg shadow-emerald-900/5">
                <div className="bg-emerald-800 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-black !text-white">
                    The Right Mix: A Single Website Can Use All Three Approaches
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-white">
                    Chosen per page type
                  </span>
                </div>
                <div className="overflow-x-auto bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-emerald-50 text-emerald-900 text-xs sm:text-sm uppercase tracking-wider">
                        <th className="py-4 px-6 font-extrabold">Page / Content Type</th>
                        <th className="py-4 px-6 font-extrabold">Implementation</th>
                        <th className="py-4 px-6 font-extrabold">Why It Fits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm sm:text-base">
                      {mixMatrix.map((row, idx) => {
                        const highlightRow =
                          (activeApproach === 0 && row.implementation.includes("Custom theme")) ||
                          (activeApproach === 1 && row.implementation.includes("ACF")) ||
                          (activeApproach === 2 && row.implementation.includes("blocks")) ||
                          activeApproach === 3;
                        return (
                          <tr
                            key={idx}
                            className={`transition-colors ${highlightRow
                                ? "bg-emerald-100/70"
                                : "hover:bg-emerald-50/40"
                              }`}
                          >
                            <td className="py-4 px-6 font-bold text-gray-900">{row.pageType}</td>
                            <td className="py-4 px-6 font-bold text-emerald-700">{row.implementation}</td>
                            <td className="py-4 px-6 text-gray-600">{row.why}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── 5. SPECIALIST AGENT TEAM & WORDPRESS SKILLS ────────── */}
        <section className="py-16 lg:py-24 bg-gray-50/70 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                Coordinated Agent Team
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Five Specialist Roles. Clear Hand-Offs.
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                The coder implements; independent Designer, Tester, and Reviewer roles inspect the rendered output and return findings for correction.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-14">
              {agentRoles.map((agent) => (
                <div
                  key={agent.num}
                  className="ai-card-hover bg-white rounded-2xl p-5 border border-gray-200 flex flex-col"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center">
                      {agent.num}
                    </span>
                    <h3 className="text-base font-black text-gray-900">{agent.role}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{agent.desc}</p>
                </div>
              ))}
            </div>

            {/* Task-Specific WordPress Playbooks */}
            <div className="bg-white rounded-3xl border border-emerald-200/80 p-7 sm:p-10 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Optimized WordPress Playbooks
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
                    Task-Specific Skills Standardize How We Build & Review
                  </h3>
                </div>
                <p className="text-sm text-gray-600 max-w-md">
                  Instead of generic prompts, our workflow loads dedicated WordPress skills for every phase of delivery.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wordPressSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-start gap-3"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                    <div>
                      <div className="font-sans text-sm sm:text-base font-semibold text-emerald-700">{skill.name}</div>
                      <div className="text-xs sm:text-sm text-gray-600 mt-1">{skill.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── 6. RESPONSIVE QA MATRIX & QUALITY GATES ────────────── */}
        <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                Browser QA & Quality Gates
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Every Key Viewport Gets a Deliberate Check.
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                A page is done only when it passes real browser inspection across 5 breakpoints and 6 engineering quality gates.
              </p>
            </div>

            {/* 5 Viewport Cards (Interactive) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
              {viewports.map((vp, idx) => {
                const isSelected = activeViewport === idx;
                return (
                  <button
                    key={vp.size}
                    type="button"
                    onClick={() => setActiveViewport(idx)}
                    className={`rounded-2xl p-5 text-center transition-all cursor-pointer border ${isSelected
                        ? "bg-emerald-600 border-emerald-700 text-white shadow-lg shadow-emerald-600/25 -translate-y-1"
                        : "bg-emerald-50 border-emerald-200 text-gray-900 hover:border-emerald-400"
                      }`}
                  >
                    <div className={`text-2xl sm:text-3xl font-black mb-1 ${isSelected ? "text-white" : "text-emerald-700"}`}>
                      {vp.size}
                    </div>
                    <div className={`text-xs sm:text-sm font-bold ${isSelected ? "text-emerald-100" : "text-gray-700"}`}>
                      {vp.label}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Viewport Focus Bar */}
            <div key={activeViewport} className="ai-fade-swap mb-12 rounded-2xl bg-emerald-50/80 border border-emerald-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold">
                  {viewports[activeViewport].size} · {viewports[activeViewport].label}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {viewports[activeViewport].focus}
                </span>
              </div>
              <span className="text-xs font-bold text-emerald-700 flex-shrink-0">
                Click any viewport to inspect
              </span>
            </div>

            {/* Quality Gates + Figma Design Inspection Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <Reveal className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-emerald-200 bg-white shadow-lg flex flex-col">
                  <div className="relative h-[260px] sm:h-[300px]">
                    <img
                      src="/ui_design_screen_hero_1773850368381.png"
                      alt="UI design system and responsive frames inspected on studio display"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-5 bg-emerald-50/60 border-t border-emerald-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        Figma MCP &amp; QA Gates
                      </div>
                      <div className="text-sm font-bold text-gray-900 mt-0.5">
                        Verified against real design frames
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold flex-shrink-0">
                      6 Quality Gates
                    </span>
                  </div>
                </div>
              </Reveal>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {qualityGates.map((gate) => (
                  <div
                    key={gate.title}
                    className="ai-card-hover rounded-2xl p-5 bg-gray-50/70 border border-gray-200 flex items-start gap-4"
                  >
                    <span className="w-11 h-11 rounded-xl bg-emerald-100 text-xl flex items-center justify-center flex-shrink-0">
                      {gate.icon}
                    </span>
                    <div>
                      <h3 className="text-base font-black text-gray-900 mb-1">{gate.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{gate.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── 6B. BUILT USING AI-ASSISTED DEVELOPMENT (TRINAYA GROUP) ── */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-emerald-50/60 to-white border-t border-emerald-100">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                    🚀 Built Using AI-Assisted Development
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-3">
                    Live Production Showcase: Trinaya Group
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                    Delivered using our AI-assisted WordPress workflow—combining design-led implementation, structured editable sections for projects, services, gallery, and blog, and multi-viewport browser QA.
                  </p>
                </div>
                <a
                  href="https://trinayagroup.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all self-start lg:self-auto"
                >
                  <span>Visit trinayagroup.com</span>
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </Reveal>

            {/* Screenshot Showcase Grid (Both Desktop Views + Balanced Content Right Column) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Both Desktop Screenshots Untouched */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="rounded-2xl overflow-hidden border border-emerald-200 bg-white shadow-xl shadow-emerald-900/5">
                  <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-xs font-sans font-medium text-gray-500">
                      https://trinayagroup.com/ — Desktop Hero (1440px)
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      AI-Assisted Build
                    </span>
                  </div>
                  <img
                    src="/services/ai-assisted-development/trinaya-desktop-hero.png"
                    alt="Trinaya Group website hero section built using AI-assisted development"
                    className="w-full h-auto block"
                  />
                </div>

                <div className="rounded-2xl overflow-hidden border border-emerald-200 bg-white shadow-lg shadow-emerald-900/5">
                  <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-xs font-sans font-medium text-gray-500">
                      Trinaya Group — Services &amp; Recent Blogs
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Editable Sections
                    </span>
                  </div>
                  <img
                    src="/services/ai-assisted-development/trinaya-desktop-services.png"
                    alt="Trinaya Group services and recent blogs sections built using AI-assisted development"
                    className="w-full h-auto block"
                  />
                </div>
              </div>

              {/* Right Column: Mobile Screenshot + Rich Content Cards (Zero Gap) */}
              <div className="lg:col-span-4 flex flex-col gap-5">
                <div className="rounded-3xl overflow-hidden border-4 border-gray-900 bg-white shadow-2xl max-w-[240px] w-full mx-auto">
                  <div className="bg-gray-900 text-white text-[11px] font-sans font-medium py-1.5 px-4 flex items-center justify-between">
                    <span>trinayagroup.com</span>
                    <span className="text-emerald-400">390px</span>
                  </div>
                  <img
                    src="/services/ai-assisted-development/trinaya-mobile.png"
                    alt="Trinaya Group mobile responsive view built using AI-assisted development"
                    className="w-full h-auto block"
                  />
                </div>

                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-6 space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    What Was Delivered
                  </div>
                  {[
                    "Custom WordPress build with clean, responsive layouts",
                    "Editable Home, About, Services, Gallery, Projects & Blog",
                    "Verified across desktop (1440px) & mobile (390px) viewports",
                    "Production-ready deployment with WhatsApp & contact integration",
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-sm text-gray-700 font-medium">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white border border-emerald-200 p-6 shadow-sm space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    Workflow &amp; Stack Used
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Built with our structured Figma-to-WordPress pipeline, pairing modular PHP templates with structured custom fields and real browser QA.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["Custom WP Theme", "ACF Fields", "Figma MCP", "5-Viewport QA", "SEO Ready"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 7. SHOWCASE CASE STUDY & HUMAN CONTROL ─────────────── */}
        <section className="py-16 lg:py-24 bg-gray-50/70 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Case Study Card */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-emerald-200 p-7 sm:p-10 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4">
                    Showcase · Case Study
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
                    Trinaya Group: Bespoke Real Estate &amp; Construction Site Made Dynamic
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-6">
                    Translating a custom multi-section design for land development, residential layouts, and construction services into an editable, responsive WordPress site at trinayagroup.com.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <div className="text-xs font-extrabold uppercase text-emerald-800 mb-1">Design Intent</div>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Full-bleed architectural hero, vision split layout, services cards, project gallery, and testimonial slider.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <div className="text-xs font-extrabold uppercase text-emerald-800 mb-1">Implementation</div>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Reusable custom WordPress theme structure with editable sections for Home, Services, Projects, Gallery, and Blogs.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <div className="text-xs font-extrabold uppercase text-emerald-800 mb-1">Verification</div>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Browser checks across 1440px desktop and 390px mobile verified hero readability, card alignment, and WhatsApp CTA visibility.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-800 text-white text-sm font-semibold">
                  Result: The approved visual direction is preserved while the Trinaya team manages projects, services, and blogs without touching code.
                </div>
              </div>

              {/* Human Approval & Control Card */}
              <div className="lg:col-span-5 ai-dark-banner text-white rounded-3xl p-7 sm:p-10 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-400/30">
                    Human Approval & Control
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black !text-white mb-3">
                    AI-Assisted Does Not Mean Unattended.
                  </h3>
                  <p className="text-gray-200 text-sm sm:text-base mb-6">
                    People retain complete authority over design direction, technical architecture, and production release.
                  </p>

                  <div className="space-y-4">
                    {[
                      { num: "01", title: "Design Sign-Off", desc: "Review the proposed design and page behavior before full build." },
                      { num: "02", title: "Implementation Review", desc: "Approve major architecture choices and inspect changes before merge." },
                      { num: "03", title: "Production Release", desc: "Run final checks and obtain explicit approval before deployment." },
                    ].map((gate) => (
                      <div key={gate.num} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/10 border border-white/10">
                        <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white font-black text-xs flex items-center justify-center flex-shrink-0">
                          {gate.num}
                        </span>
                        <div>
                          <div className="font-bold text-white text-sm">{gate.title}</div>
                          <div className="text-xs text-gray-200 mt-0.5">{gate.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 8. WHAT YOU GET, HANDOVER & PILOT ──────────────────── */}
        <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
              {/* What You Get */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                  What The Client Gets
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">
                  A Website That Looks Right and Is Practical to Manage.
                </h2>
                <div className="space-y-3">
                  {clientOutcomes.map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                    >
                      <span className="font-bold text-emerald-800 text-sm sm:w-44 flex-shrink-0 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                        {item.title}
                      </span>
                      <span className="text-sm text-gray-600">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Handover Package */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                  Complete Handover
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">
                  A Clear Handover—Not Just a Finished Homepage.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {handoverItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3"
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-sm font-medium text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4-Step Pilot Engagement */}
            <div className="rounded-3xl bg-emerald-50/70 border border-emerald-200 p-7 sm:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Start With A Focused Pilot
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
                    See the Workflow on One of Your Pages
                  </h3>
                </div>
                <button
                  onClick={() => handleOpenModal("AI-Assisted Development Pilot Page")}
                  className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-6 py-3.5 text-sm cursor-pointer shadow-md"
                >
                  Request a Pilot Page
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {pilotSteps.map((step) => (
                  <div key={step.num} className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-600 text-white font-black text-xs mb-3">
                      {step.num}
                    </span>
                    <h4 className="text-base font-black text-gray-900 mb-1.5">{step.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── 9. FAQs ACCORDION ───────────────────────────────────── */}
        <section className="py-16 lg:py-24 bg-gray-50/80 border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-4 border border-emerald-200">
                Good To Know
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                Everything you need to know about our AI-assisted WordPress and web engineering workflow.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <FAQItem key={idx} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── 10. FINAL CTA BANNER (SCHEDULE CONSULTATION) ─────────── */}
        <section className="py-20 lg:py-28 ai-dark-banner relative overflow-hidden text-white">
          <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-wider mb-6 border border-emerald-400/30">
              Start A Project
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black !text-white tracking-tight leading-tight mb-6">
              Designed With Precision.{" "}
              <span className="text-emerald-400">Built for Production.</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-200 leading-relaxed font-medium mb-8 max-w-3xl mx-auto">
              Ready to turn your Figma designs or software ideas into a fast, editable, browser-tested WordPress site? Once you reach out, our team schedules a discovery call to clarify requirements, sign an NDA if needed, and propose a clear build plan.
            </p>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <button
                onClick={() => handleOpenModal("AI-Assisted Development Consultation")}
                className="press-illusion-btn-orange bg-orange-500 text-white font-bold px-9 py-4 text-base cursor-pointer shadow-xl hover:shadow-orange-500/30 transition-all"
              >
                Schedule a Consultation
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl backdrop-blur-md transition-all"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>

        {/* ─── 11. EXPLORE OTHER SERVICES ─────────────────────────── */}
        <section className="py-16 lg:py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  Explore
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
                  Other Isarva Services
                </h2>
              </div>
              <Link
                href="/services"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5"
              >
                View all services →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherServices.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="ai-card-hover rounded-2xl p-6 bg-gray-50/70 border border-gray-200 flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-xl bg-emerald-100 text-xl flex items-center justify-center flex-shrink-0">
                    {srv.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-black text-gray-900 group-hover:text-emerald-700 transition-colors mb-1">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{srv.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Modal */}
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
