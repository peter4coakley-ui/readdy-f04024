import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Commercial Real Estate Drone Photography in El Paso";
const DESCRIPTION =
  "What an aerial shoot should show on an El Paso office, retail or industrial listing, from site context and parking to roof condition and highway access.";
const H1 =
  "Commercial Real Estate Drone Photography in El Paso: What a Listing Actually Needs";
const PUBLISHED = "2026-11-25";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp";

const faqs = [
  {
    q: "Can you shoot a commercial property while tenants are operating?",
    a: "Yes, and that is the normal case. What changes is the planning: we work out which tenants are affected by which frames, agree a time window with the owner or property manager, and handle permission and notice ahead of the day. Working hours often mean fuller parking lots, which is usually what a buyer wants to see anyway.",
  },
  {
    q: "Do you need permission to fly around a commercial site?",
    a: "The person commissioning the shoot should be the owner or the person authorised by them, and we work to their instructions on what is fine to capture. Airspace checks, any required authorisation and privacy considerations are handled during pre-flight planning, so they are settled before the shoot day rather than discovered on arrival.",
  },
  {
    q: "Does a roof photo replace a roof inspection?",
    a: "No. An aerial frame gives a buyer or lender a clear look at roof condition, mechanical units and debris at a glance, and it is genuinely useful for marketing and early screening. It is not a certified inspection, and it is not a substitute for a qualified roofer or inspector if a report is what the deal requires.",
  },
  {
    q: "What do we actually receive, and how fast?",
    a: "High-resolution aerial stills and 4K video, professionally edited with colour grading, stabilization and exposure correction. Files arrive through a private download link in web-ready and print-ready formats. Editing runs roughly two to three days after the shoot; social clips can often be turned around faster if you tell us at booking that you need them early.",
  },
  {
    q: "Can you cover a large industrial site with several buildings?",
    a: "Usually in one flight window, because aerial work moves quickly across a big footprint. For a multi-building or phased site we plan the flight path to cover the whole parcel plus specific structures in a single pass. If the site is genuinely too large for a proper set in one window, we will say so at booking rather than deliver something thin.",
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
        : "/blog/commercial-real-estate-drone-photography-el-paso";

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
                aria-label="Aerial drone view of a large El Paso site showing building rooftops, paved access drives and surrounding land"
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
                  On a commercial listing, the aerial shoot is not about a pretty
                  picture. It has to show scale, access, parking, roof condition
                  and site context in a way a broker, buyer or lender can actually
                  evaluate — because commercial real estate drone photography in
                  El Paso is read as due diligence, not decoration. That means the
                  shot list is planned around how the building is used and who is
                  looking at it, not around a generic set of angles that happens to
                  look good from 300 feet.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why a Commercial Listing Needs a Different Shoot Than a House
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A house sells on how it feels to live in. A commercial property
                  sells on how it functions as an asset, and the people evaluating
                  it are working through a different set of questions: can a
                  53-foot trailer turn into the dock, how many stalls are there
                  against the code requirement, is the roof near the end of its
                  life, how visible is the sign from the frontage road, how much
                  excess land is there.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  None of those questions are answered by a front elevation shot.
                  They are answered from above and from an angle, which is exactly
                  why the aerial set carries far more weight on a commercial
                  listing than it does on a residential one. A buyer who cannot
                  picture the site will ask for a site visit, and a wasted site
                  visit costs everyone a day.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Shot List That Actually Helps a Commercial Listing
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Each frame below exists because it answers a question someone in
                  the deal will ask. If a shot does not answer a question, it does
                  not belong in the set.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Site boundaries and lot size context
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A frame that takes in the whole parcel plus its edges tells a
                  buyer how much ground they are actually getting and how the
                  building sits within it. For retail and industrial sites this is
                  the single most valuable image in the set, because land is part
                  of the value and it is invisible from ground level.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Parking fields and traffic flow
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Show the full parking field, the stall count layout, accessible
                  stalls, drive aisles, ingress and egress points and any
                  controlled gates. A buyer wants to see whether the lot actually
                  works for the use — whether trucks can circulate, whether the
                  drive-through line backs into the aisle, whether employee parking
                  is separated from customer parking.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Loading docks and truck access
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  On industrial and warehouse properties this is the shot that
                  decides the deal. Show the dock doors, the apron depth, the
                  turning radius available, trailer parking and any yard storage
                  area. From the air you can read the whole manoeuvring envelope at
                  once, which a ground photo simply cannot convey.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Roof condition and mechanical units
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial roof systems are a capital expense line, so a clear
                  overhead frame of the roof surface, seams, ponding, mechanical
                  units and any patched areas is genuinely useful. It is not a
                  certified roof inspection and should never be presented as one,
                  but it gives a buyer an honest first look before they spend money
                  on a consultant.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Signage visibility from the road
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For retail and hospitality, a pylon or monument sign is worth real
                  money — but only if it is legible from the traffic that passes it.
                  A frame positioned at the sign height from the road, showing the
                  approach direction, proves the visibility claim instead of
                  asserting it.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Highway frontage and access
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso commercial sites are often sold on their proximity to a
                  major artery — I-10, Loop 375, US-54, Mesa or Alameda. A frame
                  that shows the property in relation to the frontage road, the on
                  and off ramps and the nearest intersection does more for a
                  listing than any amount of copy about drive times.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Nearby amenities and neighbouring tenants
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Context sells. A slightly wider frame showing what sits beside and
                  across from the property — complementary retail, a distribution
                  neighbour, a residential base for labour — tells a buyer about the
                  trade area honestly, without the misleading tight crop that makes
                  every site look like it sits on an island.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Land available for expansion
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If there is excess or undeveloped ground, photograph it
                  deliberately and separately, with a frame that shows its extent
                  and how it connects to the existing building. For an industrial or
                  retail buyer with a growth plan, that unused acreage is often the
                  reason they are looking at the site at all.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Planning the Shoot Around a Working Property
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial properties are rarely empty. Tenants are open, staff
                  are working, trucks are at the dock. Planning around that is what
                  separates a usable set from a rescheduled morning.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Tenant and occupant coordination
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Decide in advance which tenants are affected by which frames and
                  give them notice. A tenant who did not know a drone would be over
                  their loading bay is a tenant who calls the property manager
                  mid-flight. We work to the owner or manager&apos;s instructions
                  about which areas, signage or tenants should stay out of frame,
                  and we would rather know that at booking than at the curb.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Permissions and site access
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The commission should come from the owner or someone authorised
                  to grant it. Access to a rooftop, a gated yard or a secured
                  parking level can improve certain frames, so it helps to know
                  before the day who can open what. Where a site has security or a
                  controlled gate, tell us the procedure at booking.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Airspace around the airport and military installations
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Parts of El Paso sit within controlled or restricted airspace
                  because of the airport and the military installations in the
                  region. Every flight is planned with an airspace review before
                  takeoff, and where authorisation is required it is requested as
                  part of pre-flight planning — never treated as an afterthought on
                  the morning. If your property is near a helipad, a hospital, a
                  school or a boundary that looks tight, flag it when you book and
                  it becomes a planning detail instead of a problem.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Time of day, light, wind and weather
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Midday desert sun is hard and overhead: it flattens facades, burns
                  out pale concrete and throws short shadows under every canopy.
                  Early morning and late afternoon give directional light that
                  models the building and the surrounding terrain. Wind matters as
                  much as light here, and blowing dust is a real reason to hold a
                  flight. We plan a window rather than a single fixed hour wherever
                  the deadline allows, because that is what makes a genuinely good
                  flight likely rather than a gamble.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Brokers and Owners Actually Use the Footage
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The same shoot should feed several places, which is why it pays to
                  say at booking where the assets are going.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Listing photos and a short 4K video tour carry the initial
                  marketing — the loop, the fly-in, the move around the building and
                  out over the parcel. Offering memorandums and investor decks want
                  the stills at full resolution, especially the site-context and
                  roof frames, because those are the ones that answer the questions
                  a committee will raise. Social and email campaigns want the short
                  vertical and square cuts that load fast on a phone.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Then there is the long game: documenting the property over time.
                  A set shot at acquisition, again after a capital project and again
                  before a sale gives an owner a visual record that supports a
                  valuation conversation far better than a spreadsheet line. If that
                  is the plan, shoot the same angles each time from the same
                  altitude so the frames compare cleanly — our piece on{" "}
                  <Link
                    to="/blog/drone-mapping-and-surveying"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone mapping and surveying
                  </Link>{" "}
                  explains why consistent geometry matters when imagery is used as
                  a record rather than as decoration.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Ask a Drone Operator Before Booking
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Four questions separate an operator who understands commercial
                  work from someone with a drone and a free afternoon.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  First, certification. Any drone flight conducted for business
                  falls under FAA Part 107, so ask for the certificate number and
                  know that it can be checked in the FAA&apos;s public Airman
                  Registry. Our article on{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    why an FAA-certified Part 107 pilot matters
                  </Link>{" "}
                  covers what that certification actually implies for a client.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Second, insurance — ask for proof of current liability coverage.
                  Third, delivery formats: resolution, aspect ratios and whether web
                  and print versions both come back, because a broker sending to a
                  lender needs the print files. Fourth, turnaround and editing: what
                  the edit includes, how long it takes and whether a social cut can
                  arrive earlier than the full set.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Common Mistakes on Commercial Shoots
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  These are the four we see most often, and each one wastes the
                  budget it was supposed to spend.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong>Only shooting the front elevation.</strong> It is the
                  easiest frame and the least useful. A buyer cannot evaluate a site
                  from one face of a building.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong>Ignoring parking and access.</strong> The unglamorous
                  frames are the ones that get asked about first. Skip them and the
                  conversation moves to a site visit.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong>Flying too high to read the site.</strong> Altitude is not
                  a proxy for quality. A shot from 400 feet shows a building and a
                  blur of surrounding blocks; a planned shot from a lower, angled
                  position shows the dock apron and the turning radius. The right
                  height depends on the question, not on how impressive it looks.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <strong>No scale reference.</strong> An aerial frame with nothing
                  familiar in it is unreadable — a 40,000 square foot building can
                  look like a small box. Including a vehicle, a parking stall line,
                  a set of dock doors or a recognizable road edge gives the viewer
                  the proportion they need.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  When It Is Worth Hiring a Pro
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A consumer drone can produce a good-looking photo of a building.
                  What it cannot do is deliver a set that behaves like documentation:
                  consistent altitude across a time series, a planned flight path
                  that covers every side of the parcel, footage that holds up on a
                  large screen or in print, and the legal footing to fly commercially
                  in the first place.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  If the imagery is going into a listing, an offering memorandum or
                  a lender package, that difference matters. If you want a single
                  frame for a social post, it probably does not — and it is fair to
                  say so rather than sell you a full set you will not use.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How We Approach a Commercial Shoot in El Paso
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Our process is straightforward and it starts with the questions
                  the property needs to answer.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Consultation and booking come first, where we agree the shot list,
                  the deliverables and who needs the files — stills, 4K video, social
                  cuts or all three. Pre-flight planning follows over one to two
                  days: scouting the location, checking airspace, weather and
                  lighting, and building the flight path around the site. Capture on
                  the day takes roughly one to two hours depending on the size of
                  the parcel. Professional editing — colour grading, stabilization,
                  exposure and clarity correction — runs two to three days, and the
                  files arrive through a private download link in web-ready and
                  print-ready formats.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  We serve El Paso, Texas and the surrounding West Texas areas. For
                  the specific capabilities behind this work — commercial marketing
                  imagery, developments, hospitality properties and progress
                  documentation — see our{" "}
                  <Link
                    to="/commercial-drone-photography-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial drone photography and video in El Paso
                  </Link>{" "}
                  page. We do not publish a single price for commercial work because
                  the scope varies too much between a small retail pad and a phased
                  industrial site; you get a custom quote for your property. Send the
                  address, the property type and when the assets need to be live and{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    request a quote here
                  </Link>
                  , or email{" "}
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
                  Photograph the site the way a buyer reads it.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial stills and 4K video for office, retail and industrial
                  properties across El Paso and West Texas.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Request a quote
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