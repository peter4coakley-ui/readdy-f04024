import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Photography for Real Estate: Sell Faster";
const DESCRIPTION =
  "See how drone photography for real estate listings sells homes faster — aerial photos and video that make properties stand out.";
const PUBLISHED = "2026-10-13";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "What does drone photography for real estate include?",
    a: "A typical real estate drone shoot includes aerial exterior photos from multiple heights and angles, a wide establishing shot of the property and its surroundings, and often optional aerial video or a short fly-through. From our gallery of finished images, agents pick the ones that will headline the listing. Contact us for a quote and we will tailor the package to the property.",
  },
  {
    q: "How much does real estate drone photography cost?",
    a: "Pricing depends on the size of the property, how many images and whether video is included, and travel distance. Because every listing is different, contact us for a quote rather than a one-size-fits-all number — most agents bundle drone coverage with their standard listing package.",
  },
  {
    q: "Do I need a licensed pilot for real estate drone photos?",
    a: "Yes. Any drone flight flown for a real estate listing is a commercial operation, so it requires an FAA Part 107-certified pilot. Hiring a licensed, insured operator keeps your listing, your brokerage, and your client legally protected.",
  },
  {
    q: "How fast can I get drone photos back for a listing?",
    a: "Turnaround depends on the shoot and current schedule, but most real estate drone shoots are edited and delivered within a day or two. Ask us when you book and we will confirm a delivery window that fits your listing timeline.",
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
        : "/blog/drone-photography-real-estate";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How Drone Photography Helps Real Estate Listings Sell Faster",
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
      },
      publisher: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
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
                <span className="text-white whitespace-nowrap">Real Estate</span>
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
                  How Drone Photography Helps Real Estate Listings Sell Faster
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
                aria-label="Aerial drone view of a residential property and neighborhood in El Paso, Texas used for real estate drone photography"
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
                  In a crowded real estate market, the first photo is the
                  listing&apos;s handshake. Buyers scroll fast, and the homes
                  that get clicked are the ones that look different from
                  everything else. That&apos;s exactly where{" "}
                  <strong className="text-crest-deep">drone photography for real
                  estate</strong> earns its keep — aerial photos and video that
                  show a property the way a buyer has never seen it: from above.
                  Here&apos;s why it works, what a shoot includes, and how to get
                  it right in El Paso.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Aerial Photos and Video Make Listings Stand Out
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Every listing on the MLS opens with ground-level photos of a
                  front door, a living room, a kitchen. They&apos;re necessary,
                  but they&apos;re also predictable — and predictability is the
                  enemy of attention. Aerial imagery breaks the pattern. When a
                  buyer hits a listing that opens with a sweeping view of a
                  house and its lot from above, the scroll stops.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The click-through advantage
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Listings with aerial photos simply get more engagement. The
                  drone shot becomes the visual hook that pulls a buyer off the
                  search page and onto your listing — and more eyes on the
                  listing means more showings.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Video keeps buyers watching longer
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A short aerial video tour takes a buyer on a flight over the
                  home, the yard, and the surrounding streets in seconds. That
                  movement and context hold attention far longer than a static
                  image gallery, and longer engagement is one of the strongest
                  signals that a listing is worth a serious look.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What a Real Estate Drone Shoot Includes
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A professional real estate drone shoot is built around a few
                  core deliverables, all chosen to sell the property at a glance.
                </p>
                <ul className="mt-4 space-y-3 text-crest-deep/75 text-base md:text-lg leading-relaxed list-disc pl-5">
                  <li>
                    <strong className="text-crest-deep">Exterior aerials</strong>{" "}
                    — the home photographed from multiple heights and angles to
                    capture its full shape, roofline, and lot.
                  </li>
                  <li>
                    <strong className="text-crest-deep">Wide establishing
                    shots</strong> — the property shown in context with its
                    neighborhood, views, and surroundings.
                  </li>
                  <li>
                    <strong className="text-crest-deep">Aerial video or
                    fly-through</strong> — a short, smooth pass over the property
                    that works beautifully on the MLS and social media.
                  </li>
                  <li>
                    <strong className="text-crest-deep">Edited, listing-ready
                    files</strong> — color-corrected, sharpened images sized for
                    both the MLS and social platforms.
                  </li>
                </ul>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Because every property is different, the right package comes
                  down to the home, the lot, and how you plan to market it. See
                  the kind of results a shoot delivers in our{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    portfolio
                  </Link>
                  , then we can shape a package around your listing.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Drone Footage Shows What Ground Photos Can&apos;t
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Ground-level photography has one fundamental limitation: it
                  only shows what you can see from the ground. Drone footage lifts
                  the camera above the fence line and reveals the things buyers
                  actually care about but can rarely picture.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  True property size and layout
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Aerial shots make a large lot feel large. Buyers instantly
                  understand the shape of the property, how the home sits on it,
                  where the driveway leads, and how much usable outdoor space
                  there really is — details that a few ground photos simply can&apos;t
                  communicate.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The full picture of the surroundings
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Location is half the sale, and drones show it better than
                  anything else. Buyers can see nearby parks, schools, streets,
                  and open space — and in El Paso, the Franklin Mountains and
                  desert landscape often become a selling point in their own
                  right.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Choose a Licensed FAA Part 107 Pilot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Real estate drone work is commercial flying, which means it
                  legally requires an <strong className="text-crest-deep">FAA
                  Part 107-certified pilot</strong>. That certification isn&apos;t
                  a formality — it&apos;s your protection. An unlicensed operator
                  can expose your listing, your brokerage, and your client to
                  fines, liability, and insurance problems if anything goes wrong.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  When you&apos;re choosing a pilot, look for more than the
                  certificate. A strong operator also carries liability
                  insurance, understands local airspace and weather, plans the
                  shoot around the property&apos;s best angles and the best light
                  of day, and delivers polished, listing-ready files. Our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    real estate photography services
                  </Link>{" "}
                  combine all of that into one simple shoot.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Drone Photography Costs for a Listing
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  There&apos;s no single price for real estate drone photography,
                  because the work changes with the property. A small home on a
                  standard lot needs a very different shoot than a sprawling
                  acreage with a custom house and a pool. The main factors that
                  move the price are the size and complexity of the property,
                  whether you add aerial video, and how far the shoot is from the
                  pilot&apos;s base.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The simplest way to know your number is to ask. Because every
                  listing is different,{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    contact us for a quote
                  </Link>{" "}
                  — tell us the address and how you plan to market the property,
                  and we&apos;ll put together a package that fits. Most agents
                  find that adding aerial coverage to a listing is a small line
                  item against the impact it has on showings.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Book a Real Estate Drone Shoot in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Aerial photos and video turn an ordinary listing into one that
                  stops the scroll — and in a competitive El Paso market, that
                  edge is what moves a home from &quot;listed&quot; to
                  &quot;sold.&quot;{" "}
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </Link>{" "}
                  is your local, FAA-certified aerial partner, serving El Paso and
                  the surrounding area with real estate photography and video
                  built to sell.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to make your next listing stand out?{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Book a shoot
                  </Link>{" "}
                  and we&apos;ll take it from there.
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
                  Make your next listing stop the scroll.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Let Drone Ops 4U capture aerial photos and video that sell your
                  El Paso property faster — flown by licensed, insured pilots.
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