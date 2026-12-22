import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Event Drone Coverage in El Paso, TX: What It Adds";
const DESCRIPTION =
  "What aerial drone coverage adds to an outdoor event — angles you can't get from the ground — and what to plan when hiring a drone operator in El Paso.";
const H1 = "Event Drone Coverage in El Paso, TX: What It Adds to Your Event";
const PUBLISHED = "2026-10-20";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Can a drone fly over a crowd at an outdoor event?",
    a: "A licensed operator plans the flight around the people, not through them. That usually means flying outside the crowd footprint, positioning over open ground, and keeping the aircraft at a safe distance and altitude. We coordinate that flight plan with your event staff ahead of time so there are no surprises on the day.",
  },
  {
    q: "Do you offer both live coverage and a highlight reel?",
    a: "Yes. We capture aerial video and photos during the event as it happens, then edit a polished highlight reel afterward. Most edited footage is delivered within 48 hours of the shoot.",
  },
  {
    q: "What do you need from us before an event shoot?",
    a: "Three things: a confirmed open-air area where the drone can launch and fly safely, a schedule of the key moments you want captured, and confirmation that the pilot is FAA Part 107 certified. We cover the licensing side — every flight we fly is certified and insured.",
  },
  {
    q: "Is event drone coverage different from hiring a regular event videographer?",
    a: "Yes, and the two work well together. A ground videographer captures faces, details, and interviews; the drone captures scale, layout, and movement that no ground camera can reach. Many outdoor events book both.",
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
        : "/blog/event-drone-coverage-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: H1,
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
                <span className="text-white whitespace-nowrap">Events</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Events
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
                    <div className="text-white font-semibold">Drone Ops 4U</div>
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
                aria-label="Aerial sunset view over El Paso, Texas with the Franklin Mountains in the background, showing the scale of the open landscape"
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
                  Event drone coverage is aerial video and photography of an
                  outdoor event, captured live by a licensed drone operator and
                  followed by a polished highlight reel. What it adds is
                  perspective: the full size of the venue, the crowd as one
                  moving picture, and overhead reveals of the stage and grounds
                  that no ground camera can reach. In El Paso, where so many
                  events happen under open desert sky, it&apos;s the footage that
                  shows people how big the moment actually was. Here&apos;s what
                  it involves and what to plan before you book.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Drone Event Coverage Actually Is
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  It&apos;s not a photographer standing off to the side with a
                  longer lens. It&apos;s an aircraft in the air over your event,
                  flown by an operator who is watching the shot and the site at
                  the same time.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Practically, that means two deliverables from one shoot. During
                  the event, we capture live aerial video and stills as things
                  unfold — arrivals, the crowd filling in, the moment the stage
                  lights come on. Afterward, that raw material becomes a polished
                  highlight reel: cut, color graded, and stabilized into something
                  you can actually post and share.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Angles a Ground Camera Can&apos;t Get
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the whole reason to add a drone. A ground camera works
                  at eye level — it shows what a person standing there sees. A
                  drone shows what the event actually is.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Full venue scale
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  One slow pull-back and the audience immediately understands the
                  size of what you built — the footprint of the grounds, how far
                  the crowd stretches, how the whole site fits together. That
                  context is almost impossible to communicate from the ground.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Crowd energy
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  From above, a crowd reads as movement and pattern rather than a
                  wall of heads. The ebb and flow between the stage and the
                  vendors, the lines forming, the density shifting as the headline
                  act comes on — it&apos;s the kind of shot that makes a
                  highlight reel feel alive.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Overhead reveals of the stage
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A rise straight up and over the stage, or a slow orbit at
                  altitude, is a cinematic move that puts the performance in
                  context — the lights, the rig, the crowd facing in. It reads as
                  production value, even for a modest event.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Layout and grounds
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Clean aerial stills of the site layout are genuinely useful
                  beyond marketing. Organizers, sponsors, and vendors can see the
                  grounds as a whole — entrances, stages, food areas, parking —
                  which helps with next year&apos;s planning and sponsor
                  presentations.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Kinds of Events Benefit
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If it happens outdoors and has any kind of footprint, a drone
                  adds something. Outside festivals are the obvious fit — a wide
                  aerial of a festival grounds at dusk is the shot that ends up on
                  the poster next year. Community gatherings, races and
                  endurance events, and corporate outdoor functions all benefit
                  for the same reason: there&apos;s a shape and a scale to the day
                  that only shows from the air.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  We cover outdoor events of all sizes in El Paso, from a single
                  afternoon gathering to a multi-stage festival. The size of the
                  event changes the flight plan, not whether aerial coverage makes
                  sense.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How It Works With Your Event Staff
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A drone over a crowd needs coordination, not improvisation. Part
                  of the job is the conversation before the flight: what the
                  schedule looks like, where the restricted areas are, which
                  moments matter most, and where the aircraft can launch, land,
                  and hold position safely away from people.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  We work directly with event organizers and staff on that plan,
                  so the flight stays out of the way of the production, security,
                  and the audience. Then on the day, the operator flies the shots
                  that were agreed on and adapts to how the event actually
                  unfolds — because schedules slip, and the best light rarely
                  waits for the run sheet. For more on the licensing and safety
                  side of aerial work, our{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    FAA Part 107 guide
                  </Link>{" "}
                  covers it in detail.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What You Get and How Fast
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Coverage is shot in 4K, with professional color grading and
                  stabilization so the finished footage looks steady and
                  deliberate rather than raw. You get both parts: live aerial
                  coverage captured during the event, and an edited highlight reel
                  delivered afterward.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Edited delivery is within 48 hours of the shoot — which matters
                  more than it sounds. Event content has a short shelf life. If
                  the reel lands while people are still talking about the event,
                  it carries real momentum on social media and in follow-up
                  conversations with sponsors.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Plan Before the Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Three things make the difference between footage that&apos;s
                  fine and footage that sells next year&apos;s event.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  A confirmed open-air flight area
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Identify where the drone can launch, land, and hover without
                  being over people. Large outdoor sites usually have plenty of
                  room — it just needs to be agreed on rather than discovered on
                  the day.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  A schedule of your key moments
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Send over the run of show and flag the moments you care about
                  most: gates opening, the headline set, sunset, the finale. That
                  way the aircraft is already positioned instead of chasing the
                  moment.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  A pilot who is FAA Part 107 certified
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Commercial drone work in Texas requires an FAA Part 107-certified
                  pilot, and any flight over a public gathering comes with
                  additional care. Ask before you book — it protects your event,
                  your insurance, and everyone standing under the aircraft.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How It&apos;s Different From Regular Event Videography
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A ground videographer tells the human story: faces, reactions,
                  conversations, the small stuff that makes an event feel warm.
                  Drone coverage tells the spatial story: how big it was, how many
                  people came, how the whole thing looked from above.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  They aren&apos;t substitutes — they&apos;re complements. The
                  aerial perspective gives a highlight reel its scale and its
                  cinematic reveals, the ground footage gives it its heart. If you
                  already have a videographer booked, adding a drone fills exactly
                  the gap they can&apos;t cover from the floor. You can see how
                  aerial work fits alongside our other{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone services in El Paso
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Aerial Coverage for Your Next El Paso Event
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If you&apos;re planning an outdoor event in El Paso and want
                  footage that shows the scale of it, that&apos;s exactly what we
                  do.{" "}
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </Link>{" "}
                  is a local, FAA-certified aerial team — 4K capture, live
                  coverage, and an edited reel in your inbox within 48 hours.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Tell us the date, the venue, and the moments you want captured.
                  We&apos;ll come back with availability and a plan.{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Book a shoot
                  </Link>{" "}
                  and we&apos;ll take it from there — and if you&apos;re still
                  weighing options, browse the rest of the{" "}
                  <Link
                    to="/blog"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    blog
                  </Link>{" "}
                  first.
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
                  Show your event from above.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial coverage for outdoor events across El Paso — 4K capture,
                  live footage, and an edited highlight reel within 48 hours.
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