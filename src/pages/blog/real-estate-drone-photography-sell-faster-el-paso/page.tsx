import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Why Real Estate Drone Photography Sells Homes Faster in El Paso";
const DESCRIPTION =
  "Discover how aerial photography boosts real estate listings in El Paso — higher click-through rates, better buyer engagement, and faster sales with Drone Ops 4U.";
const PUBLISHED = "2026-08-31";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Do drone photos actually help a home sell faster?",
    a: "Yes. Listings with aerial photography receive more online views and clicks than those with only ground-level images, which translates to more showings and, in many cases, a faster sale.",
  },
  {
    q: "When is the best time of day to shoot aerial photos?",
    a: "The golden hours — just after sunrise or before sunset — produce soft, even lighting with fewer harsh shadows. We'll schedule your shoot around the best light for your property's orientation.",
  },
  {
    q: "Is drone photography safe and legal for real estate in El Paso?",
    a: "Yes, when handled by an FAA Part 107 certified pilot. Drone Ops 4U operates legally, carries insurance, and plans every flight around airspace rules and on-site safety.",
  },
  {
    q: "How soon will I receive my photos after the shoot?",
    a: "Most real estate shoots are edited and delivered within 24–48 hours, so your listing can go live with aerial imagery almost immediately.",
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
        : "/blog/real-estate-drone-photography-sell-faster-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Why Real Estate Listings with Drone Photography Sell Faster in El Paso",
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
                  Sell Faster with Drone Photos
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
                  Why Real Estate Listings with Drone Photography Sell Faster in
                  El Paso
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
                aria-label="Aerial drone view of an El Paso neighborhood home"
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
                  In a competitive real estate market, the listing photo is
                  often the first — and sometimes only — impression a buyer
                  gets. A ground-level shot of a front door tells a story, but
                  an aerial view shows the whole picture: the size of the lot,
                  the surrounding neighborhood, and the sweeping West Texas
                  landscape beyond the fence line. Here&apos;s why listings
                  with drone photography consistently sell faster in El Paso,
                  and how to get the most out of your aerial shoot.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Data Behind Aerial Photos and Home Sales
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The numbers are clear: listings that feature aerial imagery
                  generate more clicks and longer engagement than those that
                  rely on ground-level photos alone. In a visual-first market
                  where buyers scroll through dozens of properties, a striking
                  drone shot stops the scroll and earns the click. More clicks
                  lead to more showings, and more showings lead to stronger
                  offers. Aerial photography isn&apos;t a nice-to-have anymore —
                  it&apos;s a measurable competitive edge.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  5 Drone Shots Every Listing Needs
                </h2>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  1. The Full Property Overview
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A straight-down or slightly angled view that captures the
                  entire home, yard, and lot boundaries in a single frame. This
                  establishes scale immediately and sets the tone for the rest
                  of the gallery.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  2. The Neighborhood Context Shot
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Pull back to show the surrounding streets, parks, and nearby
                  amenities. Buyers want to know what they&apos;re buying into,
                  and this perspective gives them instant orientation.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  3. The Front Elevation Hero
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  An elevated angle of the front facade delivers a magazine-style
                  hero image that feels premium and polished — the shot that
                  becomes your listing&apos;s main photo.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  4. The Backyard and Outdoor Living Shot
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  From pools and patios to sprawling desert yards, an aerial view
                  showcases outdoor living space far better than a ground-level
                  photo ever can.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  5. The Mountain and Landscape Backdrop
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso&apos;s Franklin Mountains are a major selling point.
                  Positioning the home against that iconic backdrop frames the
                  listing with a view buyers can&apos;t resist.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Drone Video Tours Boost Engagement
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  While photos capture attention, video keeps it. A short aerial
                  tour — sweeping from the street, rising over the roofline, and
                  orbiting the property — gives buyers a cinematic walkthrough
                  they can&apos;t get from static images. Listings with video
                  hold viewers longer and are shared more often across social
                  media, expanding your listing&apos;s reach well beyond the
                  MLS. It&apos;s the difference between showing a house and
                  telling its story.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  El Paso&apos;s Unique Aerial Advantages
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso properties often sit on large lots with generous
                  setbacks — exactly the kind of scale that ground-level photos
                  undersell. Add in the Franklin Mountains, the desert skyline,
                  and the open West Texas horizon, and you have a backdrop most
                  cities simply can&apos;t offer. A drone captures all of it:
                  the acreage, the views, and the unique character of the Sun
                  City. Buyers shopping for space and scenery respond to it, and
                  it shows in how quickly well-shot listings move.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  FAA Compliance and Safety for Real Estate Shoots
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial drone operations require an FAA Part 107 certified
                  pilot, and real estate photography is no exception. A licensed,
                  insured operator understands airspace restrictions, flight
                  planning, and on-site safety protocols — protecting you, your
                  client, and the property from liability. When you hire a
                  certified pilot, you&apos;re not just getting great photos;
                  you&apos;re getting a shoot that&apos;s handled legally and
                  professionally from takeoff to touchdown.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to add aerial imagery to your next listing? Explore our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography services
                  </Link>{" "}
                  to see everything from single-photo shoots to full video
                  tours.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  When to Schedule Your Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Timing matters more than most people realize. The golden
                  hours — just after sunrise and just before sunset — deliver
                  soft, warm light with minimal harsh shadows, which makes the
                  property look its absolute best. Midday sun can wash out
                  colors and create unflattering contrast. We recommend
                  scheduling your shoot around the property&apos;s orientation
                  and the forecast, so your listing launches with the strongest
                  possible imagery. To see the kind of results you can expect,{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    view our portfolio
                  </Link>{" "}
                  of recent El Paso listings.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Choose a Drone Photographer in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Not all drone operators are created equal. Look for a pilot
                  who is FAA Part 107 certified, fully insured, and experienced
                  specifically with real estate. Ask to see recent work, and
                  make sure they understand what makes an El Paso listing stand
                  out — the mountains, the light, and the scale of the lot. A
                  local operator who knows the area will consistently deliver
                  better, faster results than a generalist. When you&apos;re
                  ready,{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    book a shoot
                  </Link>{" "}
                  and our El Paso team will get back to you with a plan and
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
                  Make your next listing stand out from above.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Get a custom aerial photography plan and quote from our El
                  Paso team — usually within one business day.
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