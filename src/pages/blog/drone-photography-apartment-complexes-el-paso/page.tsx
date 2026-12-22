import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Photography for El Paso Apartment Complexes";
const DESCRIPTION =
  "What aerial photos and video should actually show for an El Paso apartment community, what to plan before the shoot, and how to use the footage.";
const H1 = "Drone Photography for Apartment Complexes in El Paso: What It Should Show";
const PUBLISHED = "2026-11-18";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Can you shoot a community while residents are home and cars are parked?",
    a: "Yes, and realistically that will always be the case for an occupied property. The difference is in what you ask of the site beforehand: ask residents to keep drive lanes clear where a lane is the point of the shot, move any vehicles parked on the landscaped areas or blocking a building entrance, and clear bins from curbside if the shoot lands on a collection day. Aerial framing can work around a partly full parking lot, but it cannot work around cars parked on the grass or a dumpster pulled into the drive lane.",
  },
  {
    q: "How many buildings can you cover in one shoot?",
    a: "More than most people expect, because aerial work is fast per building — the time goes into planning and positioning, not into walking between buildings. For a multi-building community we plan a flight path that covers each building plus the shared grounds in one pass, then come back for specific amenity shots. If the community is large or split across a long site, we will tell you honestly at booking whether one flight window covers it properly or whether it needs a second visit.",
  },
  {
    q: "Do you need permission from the property owner or manager?",
    a: "For an occupied community, yes — the person commissioning the shoot should be the owner, asset manager or property manager, and we work to their instructions about what is fine to capture. It also helps to know in advance about any buildings, units or areas that should stay out of frame, and whether there are tenants who have asked not to be photographed.",
  },
  {
    q: "Can the same footage work for leasing, investors and social media?",
    a: "That is the main reason to shoot once, properly, rather than piece it together. One planned shoot can deliver wide establishing frames for the website and leasing pages, high-resolution stills for investor and lender decks, and vertical and horizontal clips sized for Instagram, TikTok, Facebook and YouTube. It is worth telling us at booking which of those you actually need, because the frame and the clip length differ between them.",
  },
  {
    q: "What if the community is mid-renovation?",
    a: "That is a legitimate reason to shoot — but shoot it deliberately. We can frame the finished buildings and the amenity spaces that are done, and keep the construction zone out of the hero shots, then come back after completion for the marketing set. What we would not do is shoot the property as if the work is not happening; buyers and prospective residents notice, and it undermines the rest of the imagery.",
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
        : "/blog/drone-photography-apartment-complexes-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: H1,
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
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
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
                <span className="text-white whitespace-nowrap">Commercial</span>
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
                  {H1}
                </h1>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="flex items-center gap-3 mt-7 pt-6 border-t border-white/10">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-crest-lime text-white">
                    <i className="ri-flight-takeoff-line text-lg"></i>
                  </span>
                  <div className="text-sm">
                    <div className="text-white font-semibold">Drone Ops 4U LLC</div>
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
                aria-label="Aerial drone view over an El Paso neighborhood showing building rooftops, driveways, yards and the surrounding street layout"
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
                  Good aerial coverage of an apartment community does one job: it
                  shows a prospective resident or an investor the whole property
                  in a few seconds — how the buildings sit on the site, where the
                  parking and drive lanes run, what the pool and shared grounds
                  actually look like, and what surrounds the community. Ground
                  photos can sell a unit; only an aerial can sell a site. What
                  separates useful drone photography for apartment complexes in El
                  Paso from a set of pretty overhead shots is planning the frames
                  around the questions renters and buyers ask before they ever
                  visit.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What the Aerial Set Should Actually Show
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A community is not one property, it is a layout. Build the shot
                  list around the layout.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The whole site in one frame
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Start with an establishing shot that puts every building, the
                  drive lanes and the shared amenities in a single frame. This is
                  the shot that answers &quot;how big is this place and how does
                  it work&quot; — and it is the one that ends up as the hero image
                  on a leasing page or the cover of an investor deck. It is also
                  the frame most communities never have, because it simply cannot
                  be taken from the ground.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Building elevations and how they relate to each other
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For a multi-building property, one frame per building is not
                  enough — you need frames that show which building sits where,
                  how the entries face the lot, and how much space sits between
                  them. Prospective residents are trying to picture where they
                  would live within the site, not just what the exterior looks
                  like. Angled aerials showing two or three buildings together
                  with the drive lane between them do that job better than flat
                  frontal shots.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Shared amenities, framed as usable
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Pool, spa, shade structures, barbecue areas, dog run, playground,
                  sport court, clubhouse and fitness building — each of these
                  should get a frame that shows the amenity and the space around
                  it, not a tight crop that could have been taken from a balcony.
                  From the air, a pool deck with loungers out and umbrellas open
                  reads as somewhere people spend an afternoon. The same pool
                  with furniture stacked and a cover on reads as maintenance.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Parking, access and circulation
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the least photogenic part of the set and the one renters
                  ask about most. Show the parking layout, covered and uncovered
                  spaces, guest parking, the drive-in entrances and any gated
                  access points. A single clear frame of the entry drive and the
                  parking field tells someone more about daily life at the
                  community than another exterior beauty shot.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The surroundings and what&apos;s close by
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso communities are often judged by what is near them — a
                  short hop to a major road, retail, a school, a trail, or the
                  open ground that gives the property its views. A slightly raised
                  frame that takes in the community plus the adjacent blocks does
                  that honestly, without faking proximity. It also shows the
                  terrain and the mountain backdrop, which is a genuine selling
                  point in this market and invisible from grade.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Stills or Video — and What Each Is For
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  They are not interchangeable, and the choice usually comes down
                  to where the asset will be published.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  High-resolution stills are the workhorse. They go on the leasing
                  page, into the listing on rental platforms, into investor and
                  lender decks, onto printed collateral, and into the cover image
                  of a social post. They load fast and they hold up in print.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Video earns its place when you want someone to understand the
                  layout in motion — a short 4K aerial tour that moves from the
                  entry drive across the grounds to the pool and back out over the
                  site, colour-graded and stabilized so it reads smoothly. It is
                  what a leasing landing page uses to hold attention, and what a
                  property manager sends to a corporate client who is choosing
                  between three communities without flying in.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Most communities end up wanting both, shot in the same visit so
                  the light and the site conditions match across every asset. If
                  you want the broader picture of how these fit alongside
                  inspection and progress work, our article on{" "}
                  <Link
                    to="/blog/commercial-drone-services-benefits"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial drone services and what they actually save
                  </Link>{" "}
                  covers the commercial side in more depth.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Plan Before the Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For an occupied community, prep is mostly communication and a
                  little housekeeping on the grounds.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Tell residents what is happening
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A short notice ahead of the flight — a flyer, an email, a line in
                  the community newsletter — does two things. It stops anyone
                  being surprised by an aircraft over their building, and it gives
                  residents a chance to move a vehicle off a landscaped area or
                  close a gate that should be closed in the shots. If there are
                  tenants who have asked not to be photographed, find that out
                  before the day.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Grounds, curbside and collection day
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Check the collection calendar and, if possible, avoid booking on
                  bin day — a row of dumpsters and bins at the curb is one of the
                  most visible things in an aerial frame. Rake and sweep gravel
                  beds and the drive lanes, clear the pool deck of nets, floats and
                  maintenance equipment, and pull any contractor vehicles,
                  trailers or equipment off the grounds. Arizona ash and desert
                  landscaping photograph well once tidied; the difference between
                  clean and untidy is obvious from altitude.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Timing, light and El Paso conditions
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Book for light, not for convenience. Midday El Paso sun is
                  overhead and hard, which flattens the site and puts short,
                  unflattering shadows under every shade structure. Early morning
                  and the hour before sunset give directional light that models
                  the buildings and the terrain and makes the mountain backdrop
                  read properly. Wind and blowing dust matter as much as light in
                  this region, so a booking held over a two or three day window is
                  far more likely to land a good flight than one pinned to a
                  single hour. Afternoon monsoon storms build quickly in season;
                  an early slot is the safer bet.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Airspace and privacy — handled before the day
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Any flight over a populated site involves airspace checks,
                  permissions and privacy considerations, and that is the
                  operator&apos;s job to sort out during pre-flight planning, not
                  yours. What helps is flagging anything unusual when you book:
                  proximity to a hospital helipad, a school, a stadium, or one of
                  the airspace boundaries that run through parts of El Paso near
                  Fort Bliss. Tell us early and it is a planning detail; discover
                  it on the morning of the shoot and it becomes a rescheduled
                  flight.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How a Shoot Actually Runs
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Our process is the same for a community as for any commercial
                  property, and it is worth knowing the timings so you can plan
                  around a leasing launch or an investor deadline.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  It starts with a consultation and booking, usually the same day
                  you reach out, where we work out what you actually need — which
                  buildings, which amenities, stills or video, and where the assets
                  will be published. Pre-flight planning follows over one to two
                  days: scouting the location, checking airspace, weather and
                  lighting, and building the flight path around the site. Capture
                  on the day takes one to two hours on site. Professional editing —
                  colour grading, stabilization, exposure and clarity correction —
                  runs two to three days, and files come back through a private
                  download link in web-ready and print-ready formats.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  You can see the full sequence on our{" "}
                  <Link
                    to="/process"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    process page
                  </Link>
                  , and the service itself is described on our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial and real estate aerial services
                  </Link>{" "}
                  page.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  On pricing: our scopes vary too much between a two-building
                  community and a large phased site to publish a single number
                  that would be honest. We publish separate guides to{" "}
                  <Link
                    to="/blog/drone-photography-cost-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone photography pricing in El Paso
                  </Link>{" "}
                  that explain what moves a quote, and we give a custom quote for
                  your specific site.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Aerial Coverage Will Not Do
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Two honest limits, because knowing them saves you money.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  First, aerial photography is not a survey and not a legal
                  boundary determination. It shows the site clearly and it is
                  extremely useful for marketing, for investor conversations and
                  for spotting grounds issues — but for parcel lines, easements or
                  anything that goes into a legal document, a licensed surveyor is
                  the source of truth.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Second, aerial work does not replace interior or unit-level
                  photography. A renter choosing a floor plan still needs to see
                  inside a unit. The aerial set does the site and the amenities;
                  the two work together rather than one replacing the other.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  There is also a case for waiting. If a community is a few weeks
                  from completing a renovation or opening a new amenity, shooting
                  now means shooting the property as it looked mid-work — and then
                  paying to shoot it again. When the timeline allows, one shoot
                  after completion is the better spend.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Getting More Out of One Flight
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The aerial set is a reusable asset, and a little planning gets
                  far more from it.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Put the establishing frame and the best amenity shot at the top
                  of the gallery, and make the establishing frame the cover image —
                  it is the one that communicates the most in the smallest space.
                  Cut vertical versions of your strongest clips for Instagram and
                  TikTok and keep the horizontal cut for YouTube and the website.
                  Keep the investor stills separate from the leasing gallery; they
                  answer different questions at different resolutions.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  And plan a refresh. Communities change — landscaping matures, an
                  amenity gets added, a phase completes, signage gets updated. A
                  set shot three years ago will undercut a property that has since
                  improved, so refreshing the establishing frame and a couple of
                  amenity shots on a sensible cycle keeps the marketing accurate.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Booking a Community Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Send us the address, roughly how many buildings and amenities you
                  want covered, and when the assets need to be live. We serve El
                  Paso and the surrounding West Texas areas, and we will come back
                  with a plan, availability and a quote — usually within one
                  business day. You can{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    book a shoot or ask a question here
                  </Link>
                  , or email{" "}
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>
                  . If you have a question that is not covered here, our{" "}
                  <Link
                    to="/faq"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    frequently asked questions page
                  </Link>{" "}
                  covers services, service area, turnaround and delivery formats.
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
                  Questions before the flight.
                </h2>
              </FadeUp>
              <Stagger className="mt-8 space-y-4" stagger={0.08}>
                {faqs.map((f) => (
                  <StaggerItem
                    key={f.q}
                    className="bg-crest-cream border border-black/5 rounded-lg p-6"
                  >
                    <h3 className="font-display text-lg text-crest-deep">{f.q}</h3>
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
                  Show the whole community, not just the front door.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial stills and 4K video for apartment communities across El
                  Paso and West Texas — planned, shot and delivered.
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