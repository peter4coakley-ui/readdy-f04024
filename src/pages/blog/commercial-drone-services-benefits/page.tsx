import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Commercial Drone Services Benefits | Drone Ops 4U LLC";
const DESCRIPTION =
  "Discover the top benefits of commercial drone services for businesses. Drone Ops 4U explains how aerial photography, inspection, and mapping save time and money.";
const PUBLISHED = "2026-08-31";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "Do I need special permits to use commercial drone services?",
    a: "In most cases, no. Drone Ops 4U handles all FAA compliance and airspace authorizations for you. Our pilots are FAA Part 107 certified and insured, so you never have to worry about the legal side of commercial drone operations.",
  },
  {
    q: "What industries benefit most from commercial drone services?",
    a: "Commercial drones deliver value across real estate, construction, agriculture, infrastructure inspection, energy, and marketing. Any business that needs aerial imagery, inspection, or surveying can benefit from faster, safer data collection.",
  },
  {
    q: "How much money can commercial drone services save my business?",
    a: "Savings vary by use case, but businesses typically cut inspection and surveying costs by 50% or more compared to traditional methods like manned aircraft, scaffolding, or manual site walks — while also getting results in hours instead of days.",
  },
];

export default function BlogPost() {
  const formattedDate = new Date(PUBLISHED).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const jsonLd = useMemo(() => {
    const url =
      typeof window !== "undefined"
        ? window.location.href.split("#")[0]
        : "/blog/commercial-drone-services-benefits";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Top Benefits of Commercial Drone Services for Modern Businesses",
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
      },
      url,
    };

    const faqPage = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    return [blogPosting, faqPage];
  }, []);

  return (
    <div className="min-w-0 bg-crest-cream">
      <BlogSeo title={TITLE} description={DESCRIPTION} jsonLd={jsonLd} />
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-crest-deep pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, #0052FF 0%, transparent 70%)",
            }}
          />
          <div className="relative px-6 md:px-12">
            <FadeUp>
              <nav className="flex items-center gap-2 text-xs md:text-sm text-white/55 mb-8 flex-wrap">
                <Link to="/" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Home
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <Link to="/blog" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Blog
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <span className="text-white whitespace-nowrap">
                  Commercial Drone Services
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Commercial
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Top Benefits of Commercial Drone Services for Modern
                  Businesses
                </h1>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="flex items-center gap-3 mt-7 pt-6 border-t border-white/10">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-crest-lime text-white">
                    <i className="ri-flight-takeoff-line text-lg"></i>
                  </span>
                  <div className="text-sm">
                    <div className="text-white font-semibold">
                      Drone Ops 4U LLC
                    </div>
                    <div className="text-white/60">
                      Aerial Photography &amp; Videography · El Paso, Texas
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Featured image banner */}
        <section className="px-6 md:px-12 -mt-10 relative z-10">
          <div className="max-w-5xl mx-auto">
            <FadeUp>
              <div
                className="w-full h-[260px] md:h-[440px] rounded-xl overflow-hidden border border-black/5 bg-cover bg-center"
                style={{ backgroundImage: `url(${FEATURED_IMAGE})` }}
                role="img"
                aria-label="Aerial drone view of a commercial property in El Paso, Texas"
              />
            </FadeUp>
          </div>
        </section>

        {/* Article body */}
        <section className="py-14 md:py-20">
          <div className="px-6 md:px-12">
            <article className="max-w-3xl mx-auto">
              <FadeUp>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial drone services have moved from a novelty to a
                  competitive necessity. Whether you&apos;re marketing a
                  property, inspecting infrastructure, or surveying land, the
                  aerial perspective a drone delivers is faster, safer, and more
                  affordable than traditional methods. For businesses across El
                  Paso and West Texas, the benefits of commercial drone
                  services add up quickly — here&apos;s how they translate to
                  real results for your operation.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Aerial Photography &amp; Videography for Marketing
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Nothing captures scale like a camera in the sky. Aerial
                  photography and videography give your marketing a cinematic
                  edge that ground-level shots simply can&apos;t match — whether
                  it&apos;s a sweeping view of a commercial property, a
                  dramatic flyover of a facility, or a dynamic promo for social
                  media. Listings with aerial visuals consistently earn more
                  views and higher engagement, helping your brand stand out in a
                  crowded feed. If you&apos;re ready to put that advantage to
                  work, explore our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography services
                  </Link>{" "}
                  to see exactly what&apos;s possible.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Drone Inspection for Construction &amp; Infrastructure
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Inspecting rooftops, towers, bridges, and large facilities has
                  traditionally meant scaffolding, lifts, or sending workers
                  into risky positions. A drone changes the equation — a single
                  pilot can capture detailed, high-resolution imagery of
                  hard-to-reach areas in minutes, without anyone leaving the
                  ground. The result is faster inspections, lower risk, and a
                  visual record you can review repeatedly and share with
                  engineers, insurers, and stakeholders.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  3D Mapping &amp; Surveying
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drones equipped with the right sensors can generate accurate
                  3D maps, orthomosaic images, and topographic models of a site
                  in a fraction of the time a traditional land survey takes.
                  For construction teams, developers, and agricultural
                  operations, this means current, measurable data on demand —
                  useful for tracking earthwork, calculating volumes, planning
                  site layout, and documenting conditions before and after a
                  project.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Cost Savings Compared to Traditional Methods
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The financial case for commercial drone services is hard to
                  ignore. Manned aircraft flights cost thousands per hour and
                  require extensive planning. Scaffolding and lift rentals for
                  inspections add up fast. Traditional land surveys can take
                  days and carry premium pricing. A drone accomplishes many of
                  these same jobs for a fraction of the cost, often delivering
                  results within hours. Businesses that adopt drone workflows
                  routinely cut data-collection budgets by half or more while
                  getting more frequent, more detailed information. Take a look
                  at our{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    portfolio
                  </Link>{" "}
                  to see the quality of output these savings unlock.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Compliance &amp; Safety Advantages
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Operating drones commercially in the United States requires
                  FAA Part 107 certification, airspace awareness, and proper
                  insurance. When you work with a licensed provider like Drone
                  Ops 4U, that entire compliance burden is handled for you — no
                  need to navigate regulations, secure airspace authorizations,
                  or manage liability yourself. The safety benefits extend
                  beyond paperwork too: keeping workers out of elevated or
                  unstable environments significantly reduces the risk of
                  on-the-job injuries.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to see what aerial data can do for your business?{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Get in touch
                  </Link>{" "}
                  and our El Paso team will help you plan the right commercial
                  drone solution for your goals and budget.
                </p>
              </FadeUp>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <div className="px-6 md:px-12">
            <div className="max-w-3xl mx-auto">
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> FAQ
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  Frequently Asked Questions
                </h2>
              </FadeUp>
              <Stagger className="mt-8 space-y-4" stagger={0.08}>
                {faqs.map((f) => (
                  <StaggerItem
                    key={f.q}
                    className="bg-crest-cream border border-black/5 rounded-lg p-6"
                  >
                    <h3 className="font-display text-lg text-crest-deep">
                      {f.q}
                    </h3>
                    <p className="text-crest-deep/70 text-base leading-relaxed mt-2">
                      {f.a}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-lime py-16 md:py-20">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                  Put aerial data to work for your business.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Get a custom quote from our FAA-certified El Paso team —
                  usually within one business day.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Get a quote
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </FadeUp>
        </section>

        <section className="bg-crest-cream py-12 md:py-14">
          <div className="px-6 md:px-12">
            <FadeUp>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                <i className="ri-arrow-left-line"></i>
                Back to all articles
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}