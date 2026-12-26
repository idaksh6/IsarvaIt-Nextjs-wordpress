import Image from "next/image";
import Link from "../components/AppLink";
import {
  Users,
  Lightbulb,
  TrendingUp,
  Sparkles,
  Cpu,
  RefreshCcw,
  CheckCircle2,
  Briefcase
} from "lucide-react";
import {
  generateMetadata as generateSEOMetadata,
  generateAboutPageSchema,
  generateBreadcrumbListSchema,
} from "../lib/utils/seo";
import JsonLd from "../components/JsonLd";
import AboutHeroSlider from "./AboutHeroSlider";
import { COMPANY, yearsInBusinessLabel } from "../lib/company";

const _aboutMeta = generateSEOMetadata({
  title: "IT Company in Mangalore",
  description: "Meet Isarva Infotech, a software and web development company in Mangalore. See how we work, what we build and the industries we serve.",
  keywords: ["about us", "company profile", "IT company", "software development company", "technology partner", "innovation"],
  url: "/about",
  image: "https://www.isarvait.com/isarva-og.jpg",
  noIndex: false,
});

export const metadata = {
  ..._aboutMeta,
  title: { absolute: "About Isarva Infotech | IT Company in Mangalore" },
  openGraph: {
    ..._aboutMeta.openGraph,
    title: "About Isarva Infotech | IT Company in Mangalore",
  },
  twitter: {
    ..._aboutMeta.twitter,
    title: "About Isarva Infotech | IT Company in Mangalore",
  },
};

export default function AboutPage() {
  const aboutSchema = generateAboutPageSchema({
    title: "About Isarva Infotech | IT Company in Mangalore",
    description: "Meet Isarva Infotech, a software and web development company in Mangalore. See how we work, what we build and the industries we serve.",
    url: "/about",
  });
  const breadcrumbSchema = generateBreadcrumbListSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  return (
    <div className="bg-[#FDF8F2] overflow-hidden font-sans text-[#1a1f24]">
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-36 lg:pt-48 pb-12 lg:pb-16 overflow-hidden bg-gradient-to-b from-[#F0F7F4] to-[#FDF8F2]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#10b981] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-[#84cc16] opacity-[0.05] rounded-full blur-[100px] pointer-events-none"></div>
        <div className="hero-noise-overlay"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex flex-col items-center mb-5 md:mb-10 section-animate">
            <span className="text-[#10b981] font-black tracking-[0.2em] capitalize text-[clamp(0.7rem,1.5vw,0.85rem)] mb-4">Isarva Infotech</span>
            <h1 className="font-display text-[#1a1f24] max-w-5xl mb-8">
              Precision in <span className="italic text-[#10b981] font-bold">Technology.</span> <br /> Purpose in <span className="italic text-[#10b981] font-bold">Impact.</span>
            </h1>
            <p className="mt-4 text-base lg:text-xl text-[#53606b] max-w-3xl mx-auto leading-relaxed font-medium">
              At Isarva Infotech, we are more than an IT consulting firm — we are a strategic technology partner and a catalyst for progress in an ever-evolving digital world.
            </p>
          </div>

          <AboutHeroSlider />
        </div>
      </section>

      {/* 2. REFINED TRANSFORMATION SECTION (FULL WIDTH IMAGE CONTENT) */}
      <section className="bg-white overflow-hidden border-y border-[#10b981]/10">
        <div className="flex flex-col lg:flex-row">

          {/* Left Column: Dark Green Stats Bar */}
          <div className="w-full lg:w-[350px] bg-[#16423C] text-white p-8 md:p-16 flex flex-col justify-center items-center lg:items-start space-y-10 md:space-y-16 section-animate">
            <div className="flex flex-col items-center lg:items-start">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-[#10b981]" />
              </div>
              <span className="text-5xl md:text-6xl font-display font-bold mb-2">{yearsInBusinessLabel()}</span>
              <p className="text-[#FDF8F2]/60 text-sm md:text-base tracking-widest capitalize font-bold text-center lg:text-left">Years of <br className="hidden md:block" /> Expertise</p>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6 text-[#10b981]" />
              </div>
              <span className="text-5xl md:text-6xl font-display font-bold mb-2">{COMPANY.stats.projectsLabel}</span>
              <p className="text-[#FDF8F2]/60 text-sm md:text-base tracking-widest capitalize font-bold text-center lg:text-left">Projects <br className="hidden md:block" /> Delivered</p>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-[#10b981]" />
              </div>
              <span className="text-5xl md:text-6xl font-display font-bold mb-2">{COMPANY.stats.clientsLabel}</span>
              <p className="text-[#FDF8F2]/60 text-sm md:text-base tracking-widest capitalize font-bold text-center lg:text-left">Global <br className="hidden md:block" /> Enterprises</p>
            </div>
          </div>

          {/* Right Column: Cream Content Area with Full-Width Image */}
          <div className="flex-1 bg-[#FDF8F2] p-6 md:p-16 lg:p-20 section-animate" style={{ animationDelay: '0.2s' }}>
            <h2 className="lg:text-left text-center font-display text-[#16423C] mb-6 lg:mb-12 max-w-4xl capitalize">
              Standing at the forefront of digital transformation.
            </h2>

            {/* Full Width Image Content */}
            <div className="relative w-full h-[220px] sm:h-[300px] md:h-[450px] rounded-[2rem] md:rounded-[3rem] overflow-hidden mb-12 md:mb-16 shadow-2xl ring-4 ring-white/50">
              <Image src="/enterprise-transformation-bg.webp" alt="Digital Excellence" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16423C]/90 via-transparent to-transparent flex items-end p-6 md:p-12">
                <div className="flex flex-col">
                  <h3 className="text-white font-display leading-[1]">Crafting the Future of Enterprise Solutions.</h3>
                </div>
              </div>
            </div>

            {/* Clean Feature List (2x2 Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-10">
              <div className="flex gap-4 md:gap-6">
                <div className="flex-none w-12 h-12 rounded-xl bg-[#16423C]/5 flex items-center justify-center border border-[#16423C]/10">
                  <Users className="w-6 h-6 text-[#10b981]" />
                </div>
                <div>
                  <h3 className="font-display text-[#16423C] mb-2">User-Centric</h3>
                  <p className="text-[#53606b] leading-relaxed">We build with people in mind, ensuring intuitive and impactful experiences that drive engagement and value.</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="flex-none w-12 h-12 rounded-xl bg-[#16423C]/5 flex items-center justify-center border border-[#16423C]/10">
                  <Lightbulb className="w-6 h-6 text-[#10b981]" />
                </div>
                <div>
                  <h3 className="font-display text-[#16423C] mb-2">Purpose-Driven Innovation</h3>
                  <p className="text-[#53606b] leading-relaxed">Innovating with intention and real-world value, we solve complex challenges with smart, adaptive technologies.</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="flex-none w-12 h-12 rounded-xl bg-[#16423C]/5 flex items-center justify-center border border-[#16423C]/10">
                  <TrendingUp className="w-6 h-6 text-[#10b981]" />
                </div>
                <div>
                  <h3 className="font-display text-[#16423C] mb-2">Growth & Strategy</h3>
                  <p className="text-[#53606b] leading-relaxed">Scalable solutions tailored to grow your business faster and smarter, aligning every digital brick with your vision.</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="flex-none w-12 h-12 rounded-xl bg-[#16423C]/5 flex items-center justify-center border border-[#16423C]/10">
                  <Sparkles className="w-6 h-6 text-[#10b981]" />
                </div>
                <div>
                  <h3 className="font-display text-[#16423C] mb-2">Digital Clarity</h3>
                  <p className="text-[#53606b] leading-relaxed">Stripping away complexity to deliver clean and efficient solutions that provide ultimate clarity and performance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION & VISION SECTION */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-stretch">
            <div className="bg-[#1a1f24] text-white p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] relative overflow-hidden section-animate">
              <div className="absolute top-0 right-0 p-10 opacity-10 text-[#10b981]">
                <TrendingUp className="w-48 h-48 md:w-64 md:h-64" />
              </div>
              <div className="relative z-10">
                <span className="text-[#10b981] font-black tracking-[0.2em] capitalize text-[14px] mb-2 lg:mb-6 block">Future Outlook</span>
                <h2 className="font-display text-white mb-6 md:mb-8 capitalize">Our Vision</h2>
                <p className="text-xl text-[#FDF8F2]/80 leading-relaxed font-light">
                  To empower global enterprises through transformative technology — driving progress, enriching experiences, and enabling smarter, sustainable growth.
                </p>
              </div>
            </div>

            <div className="bg-[#10b981] text-white p-10 md:p-16 rounded-[3rem] md:rounded-[4rem] relative overflow-hidden section-animate" style={{ animationDelay: '0.2s' }}>
              <div className="absolute top-0 right-0 p-10 opacity-20">
                <Cpu className="w-48 h-48 md:w-64 md:h-64" />
              </div>
              <div className="relative z-10">
                <span className="text-[#1a1f24] font-black tracking-[0.2em] capitalize text-[14px] mb-2 lg:mb-6 block">Day-to-day Execution</span>
                <h2 className="font-display text-white mb-6 md:mb-8 capitalize">Our Mission</h2>
                <p className="text-xl text-white/90 leading-relaxed font-light">
                  We deliver scalable, innovative tech solutions that help enterprises and startups achieve growth, efficiency, and impact—driven by expertise and a commitment to client success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. IMPACT & CULTURE SECTION */}
      <section className="py-12 lg:py-16 bg-[#FDF8F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
            <div className="w-full lg:w-1/2 section-animate lg:text-left text-center">
              <h2 className="font-display text-[#1a1f24] mb-8 capitalize">
                Technology should create opportunity — <span className="italic  text-[#10b981]">not just efficiency.</span>
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-10">
                <p>
                  As a people-first, innovation-led company, we turn complexity into clarity. Whether it’s building bespoke enterprise platforms, driving cloud adoption, or advancing intelligent automation, every solution is crafted by aligning deep technical expertise with a sharp understanding of strategic business goals.
                </p>
                <p>
                  We’ve built a culture where innovation fuels impact: nurturing talent from underserved regions, enabling meaningful careers, and opening doors for women and young professionals ready to shape the digital future.
                </p>
                <p className="font-bold text-[#1a1f24]">
                  Global in reach. Grounded in values. Driven by purpose.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 lg:justify-start justify-center">
                <Link
                  href="/contact"
                  prefetch={false}
                  className="press-illusion-btn-orange bg-orange-500 text-white w-fit font-bold px-6 py-2 text-base flex items-center space-x-2"
                >
                  <span>Contact Us</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 17 9"
                    className="h-2 w-4"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </Link>
                <Link
                  href="/products"
                  prefetch={false}
                  className="press-illusion-btn-orange bg-orange-500 text-white w-fit font-bold px-6 py-2 text-base flex items-center space-x-2"
                >
                  <span>Our Solutions</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 17 9"
                    className="h-2 w-4"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative section-animate" style={{ animationDelay: '0.2s' }}>
              <div className="relative w-full rounded-[4rem] overflow-hidden shadow-2xl ring-1 ring-[#10b981]/10">
                <div className="pb-[100%] lg:pb-[95%]"></div>
                <div className="absolute inset-0">
                  <Image src="/globe-final-hd.webp" alt="Digital Impact" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#10b981]/10 to-transparent pointer-events-none"></div>
                </div>
              </div>
              {/* <div className="absolute -bottom-10 -right-6 bg-white p-10 rounded-[3rem] shadow-2xl border border-[#10b981]/5 hidden md:block max-w-[320px]">
                <p className="text-xl font-display font-medium italic text-[#1a1f24] leading-relaxed">"Isarva Infotech is where technology begins to mean something more."</p>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 JOIN OUR TEAM SECTION */}
      <section className="py-12 lg:py-16 bg-[#FDF8F2] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[4rem] p-10 lg:p-20 shadow-2xl border border-[#10b981]/5 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-3/5 text-center lg:text-left">
              <span className="text-[#10b981] font-black tracking-[0.2em] capitalize text-[clamp(0.65rem,1.3vw,0.85rem)] mb-4 inline-block">Join our mission</span>
              <h2 className="font-display text-[#1a1f24] mb-8 capitalize">
                Shape the future at<br />
                <span className="text-[#10b981]"> Isarva Infotech.</span>
              </h2>
              <p className="text-xl text-[#53606b] mb-10 max-w-2xl font-medium leading-relaxed">
                We’re looking for bold thinkers who believe technology can solve the world's most complex challenges. Explore our open roles and find where you belong.
              </p>
              <Link
                href="/careers"
                prefetch={false}
                className="press-illusion-btn-orange bg-orange-500 text-white w-fit lg:mx-0 mx-auto font-bold px-6 py-2 text-base flex items-center space-x-2"
              >
                <span>View Careers</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 9"
                  className="h-2 w-4"
                >
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </Link>
            </div>
            <div className="lg:w-2/5 relative lg:block hidden">
              <div className="relative w-full h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden shadow-2xl ring-4 ring-white/50">
                <Image src="/about_tech_light_v2.webp" alt="Our Tech Culture" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#10b981] lg:flex hidden rounded-2xl  items-center justify-center text-white shadow-2xl transform rotate-12">
                <Briefcase className="w-10 h-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-12 lg:py-16 relative bg-[#1a1f24] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/agency_design_process_abstract_1773850147849.png" alt="Abstract" fill sizes="100vw" className="object-cover opacity-[0.08] mix-blend-screen" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 section-animate">
          <h2 className="font-display text-white mb-8 capitalize">
            Ready to shape the digital future?
          </h2>
          <p className="text-[clamp(1rem,2vw,1.3rem)] text-[#FDF8F2]/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            We simplify complexity through innovation—crafting custom platforms, accelerating cloud adoption, and advancing intelligent automation aligned with your strategic goals.
          </p>
          <div className="flex justify-center items-center">
            <Link
              href="/contact"
              prefetch={false}
              className="press-illusion-btn-orange bg-orange-500 text-white w-fit font-bold px-8 py-3 text-lg flex items-center space-x-3"
            >
              <span>Get In Touch</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 9"
                className="h-3 w-5"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="m12.495 0 4.495 4.495-4.495 4.495-.99-.99 2.805-2.805H0v-1.4h14.31L11.505.99z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}


