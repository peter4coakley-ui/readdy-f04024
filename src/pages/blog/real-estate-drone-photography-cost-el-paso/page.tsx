import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Real Estate Drone Photography Cost in El Paso, TX | 2026";
const DESCRIPTION =
  "Wondering what drone photography costs in El Paso? Drone Ops 4U breaks down 2026 pricing for real estate listings, commercial shoots, and packages.";
const PUBLISHED = "2026-08-18";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Do I need a licensed drone pilot for real estate photos in Texas?",
    a: "Yes. FAA Part 107 certification is legally required for commercial drone operations in Texas, including real estate photography.",
  },
  {
    q: "How fast can I get my drone photos back?",
    a: "Most shoots are edited and delivered within 24-48 hours.",
  },
  {
    q: "Can drone photography help sell my home faster?",
    a: "Yes. Listings with aerial photos receive more online views and often sell faster than those with only ground-level images.",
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
        : "/blog/real-estate-drone-photography-cost-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline:
        "How Much Does Real Estate Drone Photography Cost in El Paso, TX?",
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
                  Real Estate Drone Photography Cost
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Real Estate
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  How Much Does Real Estate Drone Photography Cost in El Paso,
                  TX?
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
                aria-label="Aerial drone photo of an El Paso, Texas neighborhood"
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
                  If you&apos;re listing a home in El Paso or the surrounding West
                  Texas area, you&apos;ve probably wondered whether aerial
                  photography is worth the investment — and what it actually
                  costs. Drone photography has become one of the fastest ways to
                  make a listing stand out, but pricing can vary widely depending
                  on what you need. In this guide, Drone Ops 4U breaks down real
                  estate drone photography pricing in El Paso for 2026 so you
                  know exactly what to expect before you book a shoot.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Average Drone Photography Pricing in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Most residential drone photography in El Paso falls into a
                  predictable range. Packages are typically built around the
                  number of edited photos delivered, whether video is included,
                  and how much time the pilot spends on site. Here&apos;s what each
                  common tier looks like.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Basic photo package (exterior aerials, 10-15 edited photos)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  An entry-level real estate shoot usually includes 10 to 15
                  professionally edited aerial photos of the property exterior.
                  This covers the home, the lot, and the surrounding neighborhood
                  from multiple angles and altitudes. In El Paso, this tier
                  typically starts around $150 to $250. It&apos;s the most popular
                  choice for standard single-family listings that just need a
                  handful of compelling shots for the MLS and online portals.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Premium photo + video package (4K video tour, 20+ photos)
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For agents who want a listing to truly stand out, a premium
                  package adds a 4K aerial video tour alongside 20 or more edited
                  photos. These packages often include cinematic fly-throughs,
                  slow reveals of the property, and short clips optimized for
                  social media. In El Paso, premium photo-plus-video packages
                  generally range from $300 to $600, depending on the property and
                  the length of the final video. This is the tier that tends to
                  generate the strongest buyer engagement.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Commercial and multi-property rates
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial shoots, large acreage, and multi-property sessions
                  are priced per project. Because these jobs often require more
                  flight time, additional planning, and larger file deliverables,
                  rates are quoted individually. If you manage several listings
                  at once, bundling multiple properties into a single day of
                  shooting is one of the most cost-effective ways to work with a
                  drone team.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Affects Drone Photography Pricing?
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  No two shoots are exactly alike. Here are the biggest factors
                  that move the price up or down.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Property size and location
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Larger properties and sprawling acreage simply take longer to
                  cover, which can affect the final quote. Location matters too —
                  shoots in busy urban corridors or near restricted airspace may
                  require additional coordination, while open rural West Texas
                  properties often allow for faster, more straightforward flights.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Turnaround time
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Standard delivery in El Paso is typically 24 to 48 hours. If you
                  need same-day or rush editing to get a listing live immediately,
                  expedited turnaround can add to the price. Planning your shoot a
                  few days ahead is the simplest way to keep costs down while
                  still getting fast delivery.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  FAA Part 107 licensed pilot requirements
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial drone photography is regulated. Any pilot flying for
                  business purposes must hold an FAA Part 107 Remote Pilot
                  Certificate. Hiring a licensed operator protects you legally and
                  ensures the work is done safely and compliantly. Unlicensed
                  operators may charge less, but they put your project — and your
                  liability — at risk. A professional drone company like Drone Ops
                  4U carries proper certification and insurance on every flight.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Real Estate Agents in El Paso Use Drone Photos
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The real question isn&apos;t just what drone photography costs —
                  it&apos;s what it returns.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Faster sales and higher offers
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Listings with professional aerial photography consistently
                  attract more online views, and more views tend to translate
                  into more showings and stronger offers. In a competitive market
                  like El Paso, aerial imagery helps your listing get noticed in
                  the first few seconds a buyer is scrolling — which is exactly
                  when most decisions to click or keep scrolling are made.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  Showcase desert landscape and mountain views
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso sits between the Franklin Mountains and the Chihuahuan
                  Desert, and that landscape is one of the city&apos;s biggest
                  selling points. Ground-level photos simply can&apos;t capture the
                  sweep of a mountain backdrop or the scale of a desert lot the
                  way an aerial shot can. Drone photography turns a property&apos;s
                  surroundings into a feature rather than an afterthought — a
                  major advantage for homes with views.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Book a Drone Shoot in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Booking is simple. Reach out to Drone Ops 4U with your property
                  details, preferred date, and what you&apos;re hoping to capture,
                  and we&apos;ll respond with a custom quote and availability —
                  usually within one business day.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Before you reach out, it helps to explore our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    real estate photography services
                  </Link>{" "}
                  so you know which package fits your needs. If you want to see
                  the kind of work we deliver first,{" "}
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
                  and let&apos;s get your listing in the air.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Whether you&apos;re selling a single home or marketing a full
                  portfolio of properties, professional aerial imagery is one of
                  the smartest investments you can make in your listing.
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
                  Ready to put your listing in the air?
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