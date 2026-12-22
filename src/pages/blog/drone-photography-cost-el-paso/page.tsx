import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Photography Cost in El Paso: 2026 Guide";
const DESCRIPTION =
  "How much does professional drone photography cost in El Paso? See 2026 pricing by project type and what affects your aerial photo or video quote.";
const PUBLISHED = "2026-09-07";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "How much does drone photography cost in El Paso?",
    a: "Most residential shoots range from $150 to $250 for a basic photo package, while premium photo-plus-video packages typically run $300 to $600. Commercial and multi-property jobs are quoted per project.",
  },
  {
    q: "Do I need a permit to fly a drone in El Paso?",
    a: "You need FAA Part 107 certification to fly commercially, and some locations — like areas near Fort Bliss or restricted airspace — require extra coordination. Drone Ops 4U handles all authorization on your behalf.",
  },
  {
    q: "How long does a typical drone shoot take?",
    a: "Most residential shoots are done in 30 to 60 minutes on site. Editing and delivery usually follow within 24 to 48 hours.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve El Paso, Horizon City, Socorro, Fort Bliss, and the wider El Paso County area.",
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
        : "/blog/drone-photography-cost-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How Much Does Drone Photography Cost in El Paso? A 2026 Guide",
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
                  Drone Photography Cost
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Pricing
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  How Much Does Drone Photography Cost in El Paso? A 2026 Guide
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
                aria-label="Aerial drone photograph of an El Paso, Texas neighborhood"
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
                  Whether you&apos;re listing a home, promoting a business, or
                  building a social media presence, aerial imagery is one of the
                  fastest ways to make your project stand out. But if you&apos;ve
                  never hired a drone operator before, you&apos;re probably
                  wondering what professional drone photography actually costs in
                  El Paso. Pricing varies based on what you need, so this guide
                  breaks down 2026 rates by project type — and explains the
                  factors that shape your quote — so you know exactly what to
                  expect before you book.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Typical Drone Photography Pricing in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Most aerial photography in El Paso falls into a few predictable
                  tiers based on the type of project. Here&apos;s a realistic look
                  at what you can expect to pay in 2026.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Real estate listing photos
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A standard residential shoot typically includes 10 to 15 edited
                  exterior aerials covering the home, lot, and surrounding
                  neighborhood from multiple angles. In El Paso, this tier
                  usually starts around $150 to $250. Premium packages that add a
                  4K video tour and 20 or more photos generally run $300 to $600.
                  For agents juggling several listings, bundling multiple
                  properties into a single day of shooting is the most
                  cost-effective option.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Social media content
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Short vertical or cinematic clips optimized for Instagram,
                  TikTok, and Facebook are priced per project. These shoots are
                  usually quick — 30 to 60 minutes on site — and deliver a
                  handful of polished, platform-ready pieces. Rates depend on how
                  many final clips you need and how much editing is involved, but
                  social-first packages are often among the most affordable ways
                  to put aerial content to work for your brand.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Commercial and multi-property projects
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial work — construction progress, large acreage,
                  corporate campuses, and multi-site jobs — is quoted
                  individually. These projects involve more flight time, more
                  planning, and larger file deliverables, so a custom quote is
                  the only accurate way to price them. The good news is that
                  getting a quote is fast and free.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Affects Drone Photography Pricing?
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  No two shoots are exactly alike. These are the biggest factors
                  that move a quote up or down.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Flight time and project scope
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Larger properties and sprawling acreage take longer to cover,
                  which affects the final price. The number of angles, altitudes,
                  and final deliverables you request all add flight and planning
                  time.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Editing complexity
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A simple color-corrected photo is quicker to deliver than a
                  fully edited 4K video with music, motion graphics, and
                  platform-specific formatting. More editing means more time —
                  and a slightly higher quote.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Licensing and FAA certification
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial drone work is regulated, and any operator flying for
                  business must hold an FAA Part 107 Remote Pilot Certificate.
                  Hiring a licensed pilot is non-negotiable — it protects you
                  legally and ensures the work is done safely and compliantly.
                  Unlicensed operators may quote lower, but they put your project
                  and liability at risk. Drone Ops 4U is fully certified and
                  insured on every flight.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Weather and travel
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Wind and weather can delay flights, especially in open desert
                  areas around El Paso County. Shoots in busy urban corridors or
                  near restricted airspace — like parts of Fort Bliss — may
                  require extra coordination. Travel outside the immediate El
                  Paso, Horizon City, and Socorro area can also add a small trip
                  fee to account for drive time.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Hiring an FAA-Certified Pilot Matters
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone photography cost isn&apos;t just about the photos — it&apos;s
                  about doing the job safely and legally. An FAA Part 107
                  certified pilot understands airspace rules, weather
                  limitations, and the specific restrictions that apply around
                  military and urban areas in the El Paso region. That expertise
                  keeps your shoot smooth, compliant, and covered by insurance,
                  which is something a hobbyist with a drone simply can&apos;t offer.
                  When you hire a professional, you&apos;re paying for accountability
                  as much as you&apos;re paying for the images.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Drone Shots Add Measurable Value
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The real question isn&apos;t what aerial photography costs — it&apos;s
                  what it returns. Listings with professional aerial photos
                  consistently draw more online views, which lead to more
                  showings and stronger offers. For businesses, aerial video
                  drives higher social engagement and helps your brand look
                  polished and established. El Paso sits between the Franklin
                  Mountains and the Chihuahuan Desert, and that landscape is one
                  of the region&apos;s biggest selling points — but you can only
                  capture its full sweep from the air. A well-executed drone
                  shoot turns a property&apos;s surroundings into a feature instead
                  of an afterthought.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Get an Accurate Quote
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The fastest way to get an accurate price is to reach out with a
                  few key details: the property or project location, what
                  you&apos;re hoping to capture, and your preferred date. With that,
                  Drone Ops 4U can respond with a custom quote and availability —
                  usually within one business day. Serving El Paso, Horizon City,
                  Socorro, Fort Bliss, and the wider El Paso County area, we&apos;re
                  your local aerial photography partner.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Before you reach out, take a look at our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography services
                  </Link>{" "}
                  to see which package fits your needs. If you want proof of what
                  we deliver,{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    view our portfolio
                  </Link>{" "}
                  of recent El Paso shoots. Then, when you&apos;re ready,{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    book a shoot
                  </Link>{" "}
                  and let&apos;s get your project in the air.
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