import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "How Long Does a Drone Shoot Take in El Paso?";
const DESCRIPTION =
  "What happens from booking to delivery on an El Paso drone shoot — planning, flight time, editing — and what can push the timeline back.";
const H1 = "How Long Does a Drone Shoot Take in El Paso?";
const PUBLISHED = "2026-12-03";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Do I need to be on site for the whole shoot?",
    a: "Not for the full window, and often not at all if the property is accessible and we have agreed the shot list in advance. What genuinely helps is having someone reachable by phone during the flight window in case a gate is locked, a vehicle needs moving or a neighbour has a question. For occupied properties — tenants, residents, staff — having the owner or manager on site for the first fifteen minutes is usually enough to get everyone aligned.",
  },
  {
    q: "How far ahead should I book if I have a hard deadline?",
    a: "Book as early as you can, because the planning and editing stages sit on either side of the flight day and neither can be compressed without hurting the result. A listing going live, a lease event or a campaign launch is much easier to hit when we are working with a two to three day weather window instead of a single locked hour. If the deadline is tight, say so at booking and we will tell you honestly what is achievable.",
  },
  {
    q: "Can you shoot more than one property in a day?",
    a: "Often yes, especially for a portfolio of nearby listings or several buildings on one site. Aerial work moves quickly once airborne — the time goes into planning and positioning rather than into walking a property — so two or three nearby addresses in one trip is usually realistic. Send the addresses at booking and we will confirm whether it fits one window or needs separate visits.",
  },
  {
    q: "What happens if the weather turns on shoot day?",
    a: "We hold the flight and rebook. Wind, blowing dust and storm activity are genuine reasons not to launch, and flying through them produces footage nobody wants. That is exactly why we plan a window rather than a single hour wherever the deadline allows — a reschedule inside an agreed window usually costs you nothing in delivery time, while forcing a flight in bad conditions costs you a usable set.",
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
        : "/blog/how-long-does-drone-shoot-take-el-paso";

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
                <span className="text-white whitespace-nowrap">Process</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Process
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">7 min read</span>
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
                aria-label="Aerial drone view over an El Paso property in late afternoon light, showing rooftops, driveways, yards and the surrounding street layout"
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
                  The honest answer is that the aircraft is only in the air for a
                  small part of the job. On a typical El Paso shoot, the
                  consultation and booking happen the same day you reach out,
                  pre-flight planning runs across one to two days, the flight
                  itself takes one to two hours on site, professional editing
                  takes two to three days, and delivery lands the same day the
                  edit is finished. So if you are asking how long does drone
                  photography take in El Paso, the practical answer is roughly
                  four to seven days from first email to finished files — with
                  the variables below deciding which end of that range you land
                  on.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Stage by Stage: What Each Step Actually Involves
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Each stage exists for a reason, and knowing what happens inside
                  it is what lets you plan around a listing date or a campaign
                  launch.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  01 · Consultation and booking — same day
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  You tell us about the property, your timeline and what the
                  footage is for. We recommend a package, agree the shot list and
                  lock in a flight date. This stage is quick because it is a
                  conversation, not a site visit — and it is the stage where a
                  vague brief costs you the most time later. Be specific about
                  where the assets are going: a listing gallery, an investor deck,
                  a social campaign and a construction log all want different
                  frames, and it is far easier to shoot them once than to go back
                  for a second flight.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  02 · Pre-flight planning — one to two days
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the stage clients most often underestimate and the one
                  that most affects the result. We scout the location, check the
                  airspace over and around the property, review the weather and
                  work out the lighting for the time of day, then build a flight
                  path that covers the shot list rather than improvising on
                  arrival. El Paso makes this stage matter more than in most
                  markets: parts of the city sit near controlled or restricted
                  airspace tied to the airport and the military installations in
                  the region, and a site that looks straightforward on a map can
                  need authorisation and a different plan entirely. Two days of
                  planning is what turns a flight into a set of images that
                  answers real questions.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  03 · Aerial capture — one to two hours on site
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Shoot day is the short part. One to two hours covers arriving,
                  setting up, flying the planned path and confirming the frames
                  as they come off the card. A single-family listing sits at the
                  lower end; a commercial site with several buildings, parking
                  fields and multiple angles will run closer to two hours, and a
                  large parcel or a multi-building portfolio can extend past that.
                  Because every shot is planned in advance, the flight is
                  deliberate — no circling while someone decides what to capture
                  next.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  04 · Professional editing — two to three days
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Every frame is colour-graded and stabilized, and photos are
                  corrected for exposure and clarity. Stabilization is not a
                  cosmetic step on aerial footage — it is what makes a clip
                  watchable on a large screen instead of nauseating — and exposure
                  correction is what keeps a bright desert roof from blowing out
                  while the shaded side of a building stays readable. This is
                  also where the deliverables get formatted: 16:9 for web and
                  YouTube, vertical 9:16 and square 1:1 for feeds and Reels.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  05 · Delivery — same day the edit is done
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Final photos and videos arrive in web-ready and print-ready
                  formats through a private download link. Web-ready means the
                  files are resized and compressed to load quickly on a listing
                  page; print-ready means they hold up in a brochure or an
                  offering memorandum. Download the whole set and keep the link
                  somewhere you will find it — it is the master copy you will
                  come back to when a broker asks for a different crop six months
                  later.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Stretches the Timeline
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The stages above are the baseline. These are the four things
                  that push a shoot past it, in rough order of how often they
                  come up.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Weather and wind
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the single most common cause of a delay, and it is
                  entirely outside anyone&apos;s control. El Paso wind picks up
                  fast, blowing dust cuts visibility and coats a lens, and
                  monsoon season builds afternoon storms that were not in the
                  morning forecast. None of those are conditions worth flying
                  through for a marketing asset. A booking held over a two or
                  three day window absorbs a bad morning without moving the
                  delivery date; a booking pinned to one hour does not.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Airspace and site conditions
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If a property needs authorisation because of nearby controlled
                  airspace, or sits beside a hospital helipad, a school or a
                  military boundary, that is resolved during pre-flight planning
                  and can add a day. It is worth flagging anything unusual when
                  you book. A site condition on the day — a gate nobody has the
                  code for, a crane operating over the parcel, a construction
                  crew where the hero frame was supposed to be — can also cost
                  you the morning.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Property readiness
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Aerial frames show everything: bins at the curb, cars parked on
                  gravel, a pool with a cover on it, hoses and tools across a
                  driveway. If the property is not ready, the shoot still happens
                  and the images are still delivered — they just carry clutter you
                  will not want in a listing. For occupied properties, the prep
                  is mostly communication: let tenants or residents know, ask for
                  vehicles to be moved off landscaped areas, and check whether
                  shoot day lands on a collection day.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Scope and deliverable count
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A single property with one 16:9 video and a set of stills is
                  fast. Add a second property, vertical social cuts alongside
                  horizontal ones, a longer cinematic tour or a whole site of
                  buildings, and both the flight window and the edit grow. This
                  is why the booking conversation matters — adding deliverables
                  later in the process is what turns a four-day turnaround into a
                  seven-day one.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Photo-Only vs. Video: How the Timeline Shifts
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Photo-only work is the fastest path. Still frames are captured
                  quickly and the edit is a matter of grading and correction, so a
                  photo set can often move through the pipeline at the shorter end
                  of the editing range — and if you need something for a listing
                  that goes live tomorrow, say so at booking and it is worth
                  asking what is realistic.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Video takes longer at both ends. Flying a cinematic tour means
                  multiple passes and moving shots rather than single frames, so
                  capture runs longer on site, and the edit involves cutting,
                  colour grading across shots, stabilization and sound design
                  rather than correcting individual stills. The two-to-three day
                  editing window is real here, and a longer piece with several
                  sequences sits at the top of it. If you need social clips
                  alongside a full cut, tell us at booking — short vertical
                  versions can usually be turned around ahead of the full edit.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The full sequence, with timings, is on our{" "}
                  <Link
                    to="/process"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    process page
                  </Link>
                  , and the capabilities behind each deliverable are described in
                  our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography and videography services
                  </Link>{" "}
                  for El Paso and West Texas.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Recurring Construction Documentation Runs on a Different Clock
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If your shoot is one visit in a construction progress series, the
                  per-shoot timeline above still applies — but the value comes from
                  the interval between visits, not from any single day.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The usual pattern is a scheduled visit at a fixed cadence through
                  the build, shot from the same positions and altitudes each time
                  so the frames compare cleanly month to month. That consistency is
                  what lets a project manager, lender or owner flip through a
                  sequence and see progress rather than a set of unrelated
                  beautiful photos. It is also what makes a time-lapse possible at
                  the end of the project — and time-lapse only works if the
                  geometry held from the first visit to the last.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Practically, that means booking the cadence up front rather than
                  remembering mid-project, and agreeing the flight positions at the
                  first visit so nobody is re-deciding them every month. If you
                  want the deeper version of how consistent aerial imagery supports
                  commercial and construction work, our{" "}
                  <Link
                    to="/commercial-drone-photography-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial drone photography and video in El Paso
                  </Link>{" "}
                  page covers the shot list and how progress documentation fits
                  alongside marketing assets.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Plan a Shoot Around a Deadline
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Work backwards from the day the assets need to be live, not
                  forward from today. Three working days of editing and delivery
                  plus a flight day plus planning time is five to six days before
                  your deadline, and leaving a weather buffer on top of that is
                  what separates a calm booking from a scramble.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Then give us three things in the first email: the address, what
                  the footage is for, and the date it needs to be live. With those
                  we can tell you honestly whether the timeline works, whether a
                  partial deliverable would get you through an early deadline, and
                  which day in the window is likely to give the best light and the
                  steadiest air. You can see recent work from around the area in
                  our{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography portfolio
                  </Link>
                  , and the service list behind it is on the{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    services page
                  </Link>
                  .
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  We serve El Paso, Texas and the surrounding West Texas areas,
                  including Horizon City, Socorro, Fort Bliss and El Paso County.
                  Send the address and your deadline and we will come back with
                  availability and a quote — usually within one business day.
                  Email{" "}
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>{" "}
                  or{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    request a quote here
                  </Link>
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
                  Working to a deadline? Start the clock early.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial photography and 4K video across El Paso and West Texas —
                  planned, shot and delivered.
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