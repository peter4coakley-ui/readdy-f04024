import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Construction Site Drone Monitoring El Paso | 2026 Guide";
const DESCRIPTION =
  "Learn how construction site drone monitoring in El Paso, TX helps builders track progress, cut costs, and improve safety with aerial data.";
const PUBLISHED = "2026-08-26";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp";

const faqs = [
  {
    q: "How much does construction site drone monitoring cost in El Paso?",
    a: "Pricing depends on site size, flight frequency, and the deliverables you need. Recurring monitoring programs are typically more cost-effective than one-off flights, and we provide a custom quote after a quick site review.",
  },
  {
    q: "How often should I schedule drone flights over my site?",
    a: "Most builders benefit from weekly or bi-weekly flights during active construction phases, with less frequent flights during slower periods. We'll help you set a schedule that matches your timeline and budget.",
  },
  {
    q: "What kind of deliverables will I receive?",
    a: "Depending on your program, you'll get high-resolution photos, 4K video, orthomosaic maps, and progress reports that can be shared directly with owners, investors, and subcontractors.",
  },
  {
    q: "Are you FAA licensed and insured?",
    a: "Yes. Drone Ops 4U is FAA Part 107 certified and fully insured, which is required for commercial construction drone operations in Texas.",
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
        : "/blog/construction-site-drone-monitoring-el-paso-tx";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Construction Site Drone Monitoring in El Paso, TX: What Builders Need to Know",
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
                  Construction Site Monitoring
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Construction
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Construction Site Drone Monitoring in El Paso, TX: What
                  Builders Need to Know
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
                aria-label="Aerial drone view of a construction site in El Paso, Texas"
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
                  Construction projects in El Paso move fast, and staying on top
                  of progress across a sprawling job site has always been a
                  challenge. Ground-level walkthroughs and manual photo logs are
                  time-consuming, inconsistent, and easy to miss things on.
                  That&apos;s exactly why more builders and developers are
                  turning to aerial drone monitoring — a faster, safer, and more
                  reliable way to document every phase of a build. Here&apos;s
                  what construction site drone monitoring in El Paso can do for
                  your next project.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Builders in El Paso Are Using Drone Monitoring
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A drone gives you a perspective a person on foot simply
                  can&apos;t get — the entire site in a single, high-resolution
                  frame. Instead of relying on scattered phone photos or
                  memory, project managers can review a complete aerial record
                  of the site at any point. For a region growing as quickly as
                  El Paso, where developments stretch across large parcels of
                  desert and foothill terrain, that bird&apos;s-eye view is no
                  longer a luxury — it&apos;s becoming standard practice for
                  builders who want to stay ahead of schedule, budget, and
                  compliance.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  5 Key Benefits of Construction Site Drone Monitoring
                </h2>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  1. Faster Progress Tracking
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drones capture the entire site in minutes, turning a multi-hour
                  walkthrough into a quick flight. Side-by-side aerial images
                  from week to week make it instantly clear what&apos;s been
                  completed, what&apos;s behind schedule, and where crews need
                  to focus next.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  2. Improved Site Safety
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Inspecting rooftops, tall structures, and hard-to-reach areas
                  from the ground puts workers at risk. A drone keeps boots off
                  dangerous terrain while still delivering detailed visuals of
                  potential hazards, material staging, and equipment placement.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  3. Better Documentation for Stakeholders
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Owners, investors, and lenders aren&apos;t always on-site.
                  Consistent aerial imagery and progress reports give them a
                  clear, verifiable record of where their money is going —
                  reducing disputes and keeping everyone aligned.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  4. Cost Savings Over Traditional Methods
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Compared to hiring manned aircraft or scheduling repeated
                  manual surveys, recurring drone flights are dramatically more
                  affordable. Catching issues early — like drainage problems or
                  misaligned work — also prevents costly rework down the line.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  5. Marketing and Pre-Sale Visuals
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The same footage that tracks progress can also sell the
                  finished product. Aerial photos and video give your marketing
                  team compelling material for listings, investor decks, and
                  social media long before the build is complete.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Expect from a Drone Monitoring Program
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A typical program starts with an initial site survey to map
                  the boundaries, identify any airspace considerations, and
                  establish the best flight patterns. From there, we capture
                  consistent aerial photos and video on a schedule that matches
                  your build, then deliver organized files and progress reports
                  you can share with your team. Because our pilots are FAA Part
                  107 certified, flights near El Paso&apos;s airspace are
                  handled safely and compliantly.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  If you&apos;re exploring the full scope of what aerial work
                  can cover, take a look at our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    construction progress services
                  </Link>{" "}
                  to see how monitoring fits alongside our real estate and
                  commercial offerings.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Often Should You Fly Over Your Site?
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  There&apos;s no one-size-fits-all answer, but most active
                  builds benefit from weekly or bi-weekly flights during peak
                  construction. Slower phases — like interior finishing or
                  punch-list work — may only need monthly updates. The right
                  cadence balances documentation value against budget, and
                  we&apos;ll work with you to find the sweet spot. To see the
                  level of quality you can expect,{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    view our portfolio
                  </Link>{" "}
                  of recent aerial work across El Paso and West Texas.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to get eyes on your site from above?{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Book a monitoring session
                  </Link>{" "}
                  and our El Paso team will respond with a custom schedule and
                  quote — usually within one business day.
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
                  Keep every phase of your build on track.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Get a custom drone monitoring plan and quote from our El Paso
                  team — usually within one business day.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Book a session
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