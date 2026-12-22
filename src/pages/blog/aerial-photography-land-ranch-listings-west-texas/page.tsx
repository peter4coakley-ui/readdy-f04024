import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Aerial Photography for West Texas Land Listings";
const DESCRIPTION =
  "Why land and ranch listings are hard to photograph from the ground, what aerial imagery should show buyers, and how to plan the shoot.";
const H1 = "Aerial Photography for West Texas Land and Ranch Listings";
const PUBLISHED = "2026-11-04";
const POST_URL = "https://droneops4ullc.com/blog/aerial-photography-land-ranch-listings-west-texas";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "What if the parcel has no legal road access or the gate is locked?",
    a: "Tell us before the flight date. A locked gate, a long private easement, or a parcel with no frontage all change where the drone launches from and which angles are usable. Instead of a ground survey of the access route, we can fly the approach corridor from the nearest legal launch point and show the buyer exactly where the access runs and how it connects to the parcel.",
  },
  {
    q: "How far outside El Paso will you travel for a land listing?",
    a: "We serve El Paso and the surrounding West Texas areas. Larger acreage often sits well outside city limits, and travel is part of the conversation — send the parcel location, acreage, and the date you need images by, and we will confirm coverage and availability with a custom quote, usually within one business day.",
  },
  {
    q: "Can you re-fly the same parcel in a different season?",
    a: "Yes, and for ranch and grazing land it is often worth it. Dry-season and green-season aerials show two genuinely different properties, and buyers who know West Texas read a lot into ground cover, tank levels, and how the land holds moisture. A second flight also gives you fresh imagery if the listing has been sitting a while.",
  },
  {
    q: "What happens if the weather turns on shoot day?",
    a: "Wind, dust, and low cloud all affect whether a flight is worth making, and the pre-flight planning step exists for exactly that reason. We check airspace, weather, and lighting before the shoot day and will move the flight rather than deliver flat, hazy aerials that make the land look worse than it is. The date gets re-locked at no cost to the quality of the final set.",
  },
];

export default function BlogPost() {
  const formattedDate = new Date(PUBLISHED).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const jsonLd = useMemo(() => {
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
        "@id": POST_URL,
      },
      url: POST_URL,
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
                <span className="text-white whitespace-nowrap">Land &amp; Ranch</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Land &amp; Ranch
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
                aria-label="Aerial drone photograph of open West Texas land showing parcel boundaries, dirt access roads and surrounding terrain near El Paso"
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
                  Land, lots, and ranch property sell on the things a ground
                  camera cannot show: boundaries, access, terrain, water, and
                  what surrounds the parcel. An agent standing at the fence line
                  can photograph a gate and a horizon — not the shape of the
                  acreage, the drainage running through it, or the fact that a
                  paved road ends two hundred yards from the corner. Aerial
                  photography is the fastest way to put all of that in front of a
                  buyer before they decide whether the drive out is worth their
                  afternoon.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why raw land is the hardest property type to photograph from the ground
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A house gives a photographer something to point at. Land gives
                  you a fence, a gate, some scrub, and a lot of sky. Every
                  defining feature of a parcel is either too large to fit in a
                  frame, invisible from eye level, or hidden behind the terrain
                  itself — a rise in the ground will hide an entire back section
                  from the road, and a dry wash only reads as a drainage line
                  from above.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  That mismatch is why land listings so often get a handful of
                  gate photos and a plat map, and why buyers call with questions
                  the photos should have answered. The listing photos are not
                  doing the selling — a surveyor&apos;s PDF and a phone call are.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What a buyer actually needs to see
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A land buyer is not evaluating a view. They are solving a set of
                  practical problems, in roughly this order — and the shot list
                  should follow that order rather than a pretty-picture order.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Parcel boundaries and shape
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  An angled aerial that includes the whole parcel and a margin of
                  everything around it does more than a straight-down shot. The
                  buyer needs to see the proportion — is it a long strip or a
                  square? Does one side run along a road while the other three sit
                  against open desert?
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Road and gate access
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Where the access actually is, what kind of surface it is, and
                  how far it runs from pavement to the buildable area. This is the
                  single most-asked question on rural listings and the one ground
                  photos handle worst.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Terrain and drainage
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Slope, high points, low spots, and the natural path water takes
                  across the property. In West Texas this matters more than in
                  most markets — a parcel that looks flat from the road can have a
                  wash cutting right through the middle of the best building
                  site.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Water features and tanks
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Stock tanks, ponds, and any standing water, shown in context
                  with the surrounding land so a buyer can judge size and
                  position rather than guessing from a close-up.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Structures, utilities, and improvements
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Barns, corrals, pads, fencing, power lines, and anything already
                  on the ground — plus how it all sits relative to the access
                  point. Aerial coverage documents improvements honestly instead
                  of cropping around them.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Neighboring development or open space
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  What is next door is half the value proposition on rural land.
                  A wider shot that includes adjacent parcels, nearby
                  development, or unbroken open space answers the question buyers
                  ask on every call: what am I actually buying into?
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Photo vs. video for land listings
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Both have a job, and they are not interchangeable.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong className="text-crest-deep">Stills</strong> are what
                  the buyer studies. They go in the MLS, they get zoomed into,
                  they are what an agent screenshots and texts to a client. Each
                  still should answer one specific question, which is why a land
                  set runs heavier on coverage than a house set does — more
                  angles, fewer beauty shots.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong className="text-crest-deep">Video</strong> does
                  something stills cannot: it shows the approach. A short aerial
                  flight that follows the access road in, sweeps the boundary, and
                  reveals the terrain gives a buyer the experience of arriving —
                  which is exactly the decision they are trying to make from
                  several hundred miles away. For large acreage and ranch
                  property, a 4K tour often earns its place next to the stills. If
                  the listing is also going out on social, vertical clips cut from
                  the same flight extend the reach without a second shoot.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  A practical shot list for a West Texas parcel
                </h2>
                <ul className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4 space-y-3 list-disc pl-5">
                  <li>
                    A wide establishing shot with the entire parcel in frame and
                    enough surrounding land to give it context.
                  </li>
                  <li>
                    A higher, near-vertical frame showing the full boundary and
                    how the shape reads against neighboring parcels.
                  </li>
                  <li>
                    The access sequence: pavement, the gate, the road or track in,
                    and where it lands on the property.
                  </li>
                  <li>
                    Two or three angled shots across the terrain from different
                    corners, so slope and drainage are visible instead of
                    flattened.
                  </li>
                  <li>
                    Any water, tanks, or seasonal ponds, framed with enough land
                    around them to judge scale.
                  </li>
                  <li>
                    Structures, fencing, corrals, and utilities, plus a wider frame
                    showing how they relate to the access.
                  </li>
                  <li>
                    A shot looking outward from the parcel toward the nearest
                    development, road, or open space.
                  </li>
                </ul>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Timing the shoot: season, sun angle, and West Texas light
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Light here is not a minor detail. West Texas sun is hard and
                  high, and dry ground throws back a lot of glare — shoot a bare
                  parcel at midday and the terrain flattens into a pale, uniform
                  surface with the drainage invisible. Early morning and late
                  afternoon are when texture, slope, and the shape of the land
                  actually separate.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Season changes the product too. Green ground cover photographs
                  very differently from dry season, and a listing shot in one
                  condition will be judged against it. If a parcel has been on
                  the market across seasons, a second flight gives you imagery
                  that matches what a buyer will actually see when they drive out.
                  Wind and dust are the other variable — a hazy day produces flat,
                  unflattering aerials, which is why airspace, weather, and
                  lighting get checked before the shoot date rather than on the
                  morning of.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to prepare before the flight
                </h2>
                <ul className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4 space-y-3 list-disc pl-5">
                  <li>
                    Send the parcel location and acreage ahead of time so the
                    flight area can be scoped properly.
                  </li>
                  <li>
                    Arrange gate access, or tell us the gate is locked so a legal
                    launch point can be planned instead.
                  </li>
                  <li>
                    Clear the buildable area and any improvements of vehicles,
                    equipment, and debris you do not want in the final frames.
                  </li>
                  <li>
                    Note the features you specifically want documented — a tank, a
                    well, an easement, a property corner.
                  </li>
                  <li>
                    Have the plat or survey on hand for your own reference. It is
                    useful context for framing the shots, even though the imagery
                    does not replace it.
                  </li>
                </ul>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How the images are delivered for MLS and land platforms
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Land listings live in more places than a house listing does —
                  the MLS, land-specific listing sites, an agent&apos;s site, a
                  printed flyer handed out at the gate. That is why web-ready and
                  print-ready formats both matter here. Compressed files look fine
                  on a screen and turn to mush in print; a full-resolution aerial
                  of a wide parcel is exactly the kind of image that gets printed
                  large on a brochure.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Our workflow is straightforward: consultation and booking to
                  recommend the right package and lock the flight date, pre-flight
                  planning to scout the location and check airspace, weather, and
                  lighting, aerial capture on shoot day, then editing with color
                  grading, stabilization, and exposure correction. Finished 4K
                  video and high-resolution photos arrive as web-ready and
                  print-ready files through a private download link, usually
                  within 2-3 days of the shoot.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How aerial imagery supports pricing — and cuts wasted showings
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The most expensive part of selling rural land is not the
                  marketing. It is the hours spent driving buyers to parcels that
                  turn out to be wrong for them — no real access, no buildable
                  site, or terrain that does not match what the listing implied.
                  Good aerial coverage filters that out before anyone gets in a
                  truck.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  It also sharpens the price conversation. When the access,
                  drainage, water, and surroundings are documented in the listing,
                  a seller can defend an asking price on visible facts instead of
                  description alone — and a buyer who has already seen the
                  constraints tends to arrive with a realistic offer rather than a
                  lowball built on assumptions.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  An honest note: what aerial imagery is not
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone imagery is not a survey, and it is not a legal boundary
                  determination. A photograph can show where a fence runs and
                  where a road appears to enter — it cannot tell you where the
                  recorded property line is, and it should never be presented to a
                  buyer as if it can. For anything that carries legal or title
                  weight, a licensed surveyor is still the source of truth.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  What aerial coverage does is make the parcel legible: access,
                  terrain, water, improvements, and surroundings, all in one set of
                  images a buyer can read in a few seconds. If you need measured
                  site data on top of that, our{" "}
                  <Link
                    to="/blog/drone-mapping-and-surveying"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone mapping and surveying guide
                  </Link>{" "}
                  explains what photogrammetry can and cannot give you.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Book a flight for your land or ranch listing
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone Ops 4U LLC is based in El Paso and covers El Paso and the
                  surrounding West Texas areas. Our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography and videography services
                  </Link>{" "}
                  include stills that show scale and surroundings, 4K aerial
                  tours, and social clips cut for vertical platforms — and the{" "}
                  <Link
                    to="/blog/drone-photography-real-estate"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    real estate drone photography guide
                  </Link>{" "}
                  walks through how the same approach works for residential
                  listings.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Send the parcel location and acreage, and we will come back
                  with a custom quote and availability, typically within one
                  business day. You can{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    request a quote or book a shoot
                  </Link>{" "}
                  through the contact page, or email{" "}
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>
                  .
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
                  Put your land in front of buyers.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial stills and 4K video that show the boundaries, access, and
                  terrain of your West Texas parcel.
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