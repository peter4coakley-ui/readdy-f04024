import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Roof Inspections: Safer, Faster & More Accurate";
const DESCRIPTION =
  "Roof inspections by drone capture high-resolution photos and thermal data without ladders or risk. Learn why El Paso property owners are switching.";
const PUBLISHED = "2026-09-28";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp";

const faqs = [
  {
    q: "How much does a drone roof inspection cost in El Paso?",
    a: "Pricing depends on the size and complexity of the roof and how detailed a report you need. A single-family home costs far less than a large commercial or solar array, so contact us for a quote tailored to your property.",
  },
  {
    q: "Do I need a licensed pilot for a drone roof inspection?",
    a: "Yes. Any drone flight performed for a business purpose, including a roof inspection, requires an FAA Part 107-certified pilot. Insurance and compliance go hand in hand with a professional operator.",
  },
  {
    q: "Can a drone inspect a roof without anyone getting up there?",
    a: "In most cases, yes. A drone captures high-resolution and thermal imagery from the air, which means no one has to climb a ladder or walk a pitched roof just to see its condition.",
  },
  {
    q: "Will a drone roof inspection work for insurance claims?",
    a: "It can. Clear aerial photos and thermal data help document hail, storm, and moisture damage for insurers, adjusters, and contractors. Contact us for a quote and we can discuss what your claim needs.",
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
        : "/blog/drone-roof-inspection-el-paso-tx";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Drone Roof Inspections: Safer, Faster & More Accurate",
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4U",
      },
      publisher: {
        "@type": "Organization",
        name: "Drone Ops 4U",
        url: "https://droneops4ullc.com",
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
                <span className="text-white whitespace-nowrap">Inspection</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Inspection
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Drone Roof Inspections: Safer, Faster &amp; More Accurate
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
                aria-label="Aerial drone view of a large roof in El Paso, Texas captured for an inspection"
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
                  Every roof tells its story from up high — cracked tiles after a
                  hailstorm, a flashed joint that&apos;s starting to pull away, or
                  moisture hiding under shingles after a monsoon. The problem is
                  that reading that story usually means sending someone up a
                  ladder. For El Paso property owners, managers, and real estate
                  agents, a <strong className="text-crest-deep">drone roof
                  inspection</strong> changes that entirely: you get a full,
                  detailed look at the roof without anyone setting foot on it.
                  Here&apos;s why more property owners are making the switch.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Climbing a Roof Is Risky — and How Drones Remove the Hazard
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Roofs are one of the most dangerous places on any property.
                  Ladders tip, slopes are steeper and slicker than they look, and
                  a two-story home or a commercial building raises the stakes
                  fast. Add El Paso&apos;s summer heat and blinding sun, and even a
                  routine check becomes a serious safety risk for anyone climbing
                  up — whether that&apos;s a homeowner, an inspector, or a
                  maintenance worker.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  A drone removes that hazard completely. The aircraft flies the
                  roof while the operator stays safely on the ground, capturing
                  every slope, valley, and edge from angles a person could never
                  safely reach. No harnesses, no ladders, no one walking a
                  brittle surface just to see how it&apos;s holding up.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What a Drone Captures vs. a Manual Walk
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A quick manual walk gives you a partial picture — whatever you
                  can see from a few vantage points while being careful not to
                  damage the surface. A drone gives you the whole roof.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  High-resolution imagery
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Modern camera drones capture crisp 4K stills and video of every
                  section of the roof. That means you can zoom in on a single
                  cracked shingle, trace flashing along a vent, or spot a
                  loose fastener — and keep a clear, dated record of the roof&apos;s
                  condition over time. That documentation is invaluable when you
                  compare before and after a repair, or hand evidence to an
                  insurer.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Thermal imagery
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Thermal sensors reveal what your eyes can&apos;t. Moisture
                  trapped under the roofing material shows up as a distinct
                  temperature difference, so a thermal drone flight can flag
                  hidden water intrusion, poor insulation, or missing material
                  long before it becomes visible damage. On a manual walk, those
                  problem areas stay invisible until the leak shows up inside.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Much Time and Money a Drone Inspection Saves
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A thorough manual inspection of a large roof can eat up hours
                  and often needs two people working safely. A drone covers the
                  same roof in a fraction of the time, which means lower labor
                  and less disruption to the property.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The bigger savings are indirect. Catching a small issue early —
                  a lifted shingle, a clogged drain, a problem flashing — usually
                  costs far less than repairing the water damage it would cause
                  months later. For property managers running multiple buildings,
                  the ability to inspect every roof quickly and compare them side
                  by side turns maintenance from reactive to proactive.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Where Drone Roof Inspections Help Most
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Certain situations make a drone inspection especially valuable.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Insurance claims
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  When filing a claim, clear, dated, aerial images of the damage
                  are worth their weight in gold. They document exactly what
                  happened and when, giving adjusters and contractors a shared
                  reference they can act on.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Hail and storm damage
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso&apos;s storms can be brutal on roofing. Hail bruises
                  shingles and dents metal, and high winds tear at edges and
                  flashing — often in ways that aren&apos;t obvious from the ground.
                  A drone flight after a storm gives you a fast, honest picture
                  of what needs attention.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Pre-purchase home inspections
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Buying a home? A drone inspection gives you a clear look at the
                  roof before you commit, so there are no expensive surprises
                  after closing. It&apos;s a small cost that can flag a
                  five-figure problem in time to negotiate.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Commercial roofs and solar arrays
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Large flat commercial roofs and rooftop solar arrays are
                  perfect candidates for drone inspection. Thermal imaging can
                  highlight underperforming solar panels and moisture intrusion
                  across a wide area, all without sending technicians onto a
                  sprawling roof.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What an FAA-Certified Part 107 Pilot Brings to the Job
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Any drone flight performed for a business purpose — including a
                  paid roof inspection — requires an{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    FAA Part 107-certified pilot
                  </Link>
                  . That certification is the legal baseline, but it also means
                  the operator understands airspace, weather limits, and safe
                  flight planning — which matters around El Paso, where
                  restricted airspace and tall structures both demand care.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  A licensed pro also delivers a better product. Careful flight
                  planning, stable framing, and proper thermal calibration turn a
                  flight into genuinely useful documentation instead of a shaky
                  video. If you&apos;re weighing aerial work against other
                  options, our guide to the{" "}
                  <Link
                    to="/blog/commercial-drone-services-benefits"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    benefits of commercial drone services
                  </Link>{" "}
                  walks through where drones pay off most, and{" "}
                  <Link
                    to="/blog/construction-site-drone-monitoring-el-paso-tx"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    construction site drone monitoring
                  </Link>{" "}
                  shows how recurring aerial flights track a roof from build to
                  finish.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  For El Paso property owners who want a safe, thorough look at
                  their roof,{" "}
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </Link>{" "}
                  delivers drone roof inspections with high-resolution and
                  thermal imagery — flown by licensed, insured pilots. Contact us
                  for a quote and we&apos;ll help you see exactly what&apos;s up
                  there.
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
                  Frequently asked questions.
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
                  See your roof from a safer angle.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Let Drone Ops 4U capture high-resolution and thermal imagery
                  of your roof — no ladders, no risk.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Book an inspection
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