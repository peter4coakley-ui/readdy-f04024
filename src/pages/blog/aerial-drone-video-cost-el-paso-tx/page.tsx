import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Aerial Drone Video Cost in El Paso, TX | 2026 Pricing Guide";
const DESCRIPTION =
  "Wondering how much aerial drone video costs in El Paso, TX? Our 2026 pricing guide breaks down rates for real estate, commercial, and social media projects.";
const PUBLISHED = "2026-08-26";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "Do I need a permit to fly a drone in El Paso?",
    a: "For most standard commercial shoots, no special permit is required beyond FAA Part 107 certification. However, flights near airports, restricted airspace, or certain public events may need additional authorization, which Drone Ops 4U handles as part of the planning process.",
  },
  {
    q: "How long is a typical drone video shoot?",
    a: "Most shoots take 1 to 2 hours on-site, though larger commercial or event projects can run longer. Editing is typically completed and delivered within 24-48 hours.",
  },
  {
    q: "Can you edit the footage for me?",
    a: "Yes. Every package includes professional editing, color grading, stabilization, and music selection, so you receive a polished, ready-to-post final product.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in El Paso and serve the surrounding region including Horizon City, Socorro, Clint, and the broader El Paso County and West Texas area.",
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
        : "/blog/aerial-drone-video-cost-el-paso-tx";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Aerial Drone Video Cost in El Paso, TX | 2026 Pricing Guide",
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
                  Aerial Drone Video Cost
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Aerial Video
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">7 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Aerial Drone Video Cost in El Paso, TX | 2026 Pricing Guide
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
                aria-label="Aerial drone video of an El Paso, Texas property"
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
                  If you&apos;re marketing a home, a business, or a brand in El
                  Paso, aerial video is one of the most powerful tools at your
                  disposal. But how much does drone video actually cost? The
                  honest answer is that it depends on the length of the final
                  edit, the complexity of the shoot, and what you&apos;re trying
                  to achieve. In this 2026 guide, Drone Ops 4U breaks down
                  aerial drone video pricing in El Paso, TX, so you can plan
                  your budget with confidence.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Much Does Aerial Drone Video Cost in El Paso?
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Most drone video in El Paso is priced by the length and
                  purpose of the final edit. Shorter, simpler clips cost less,
                  while longer, heavily edited productions command higher
                  budgets. Here&apos;s what you can expect across the most common
                  project types.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Short Social Media Clips (15-60 seconds)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  These are the bite-size vertical or square clips built for
                  Instagram Reels, TikTok, and YouTube Shorts. Because
                  they&apos;re quick to capture and edit, they&apos;re usually
                  the most affordable option. Expect to pay roughly $150 to $350
                  for a single polished 15-60 second clip, depending on location
                  and how many versions you need.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Real Estate Listing Videos (1-3 minutes)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A full listing video gives buyers a cinematic tour of the
                  property. These typically include aerial reveals, fly-throughs,
                  and a mix of exterior and interior footage. In El Paso, real
                  estate listing videos usually range from $300 to $700,
                  depending on property size and the length of the edit.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Commercial Property &amp; Business Promos (2-5 minutes)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial promos require more planning, often across multiple
                  locations, along with heavier editing and branding. These
                  projects typically range from $600 to $1,500 or more,
                  depending on scope, duration, and the number of revisions
                  included.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Event &amp; Wedding Highlight Reels (3-10 minutes)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Capturing an event from above and cutting it into a highlight
                  reel takes time both on-site and in the edit suite. Expect to
                  invest roughly $500 to $1,200 for a professional event
                  highlight reel, depending on the length of coverage and the
                  final edit.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Affects Drone Video Pricing in El Paso?
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  No two drone video projects are alike. Here are the biggest
                  factors that move the price up or down.
                </p>
                <ul className="mt-5 space-y-3">
                  {[
                    "Flight time — Longer or multi-location shoots take more time on-site, which directly affects the quote.",
                    "Editing complexity — Color grading, motion graphics, music licensing, and revisions all add time in the edit suite.",
                    "Location & travel — Most El Paso projects are local, but shoots farther out in West Texas may carry a small travel fee.",
                    "FAA licensing & permits — Commercial pilots must hold an FAA Part 107 certificate, and flights near restricted airspace may require extra authorization.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed"
                    >
                      <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-white shrink-0 mt-1.5">
                        <i className="ri-check-line text-xs"></i>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why El Paso Businesses &amp; Realtors Choose Aerial Video
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Aerial video isn&apos;t just a nice-to-have — it&apos;s a
                  measurable advantage in a crowded market.
                </p>
                <ul className="mt-5 space-y-3">
                  {[
                    "Stand-out listings — Video listings get more clicks and views than photo-only posts, helping properties rise above the competition.",
                    "Higher engagement — Drone clips consistently outperform static content on social platforms, stopping the scroll and boosting reach.",
                    "Showcase large properties — Aerial video captures the full scale of acreage, commercial sites, and sprawling estates in a way ground cameras never can.",
                    "Unique desert & Sun City views — El Paso's Franklin Mountains and Chihuahuan Desert backdrop are selling points that only a drone can truly frame.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed"
                    >
                      <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-white shrink-0 mt-1.5">
                        <i className="ri-check-line text-xs"></i>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Drone Ops 4U: Your Local Aerial Video Partner in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone Ops 4U is an El Paso-based aerial photography and
                  videography company specializing in real estate, commercial,
                  and social media content. We&apos;re FAA Part 107 licensed,
                  fully insured, and committed to delivering polished, cinematic
                  footage that helps our clients stand out.{" "}
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Learn more about us on our homepage
                  </Link>{" "}
                  or explore our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone video services
                  </Link>{" "}
                  to see everything we offer.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  When you&apos;re ready to put your project in the air,{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    book a shoot
                  </Link>{" "}
                  and we&apos;ll respond with a custom quote and availability —
                  usually within one business day.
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
                  Ready to put your project in the air?
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Get a custom quote and availability from our El Paso team —
                  usually within one business day.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Book a shoot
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