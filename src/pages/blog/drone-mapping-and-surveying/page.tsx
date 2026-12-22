import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Mapping & Surveying: What It Is and How It Works";
const DESCRIPTION =
  "Learn how drone mapping and surveying works, what it's used for, and how it compares to traditional land surveys for construction and real estate.";
const PUBLISHED = "2026-10-06";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp";

const faqs = [
  {
    q: "What is the difference between drone mapping and a regular aerial photo?",
    a: "A regular aerial photo is a single image taken from above. Drone mapping captures hundreds of overlapping images and stitches them into an accurate, to-scale map — the resulting orthomosaic, 3D model, and point cloud can be measured, so you can pull distances, areas, and volumes from them.",
  },
  {
    q: "How accurate is drone surveying compared to a traditional land survey?",
    a: "With proper ground control points, drone mapping can reach accuracy within a few centimeters, which is more than enough for progress tracking, volume calculations, and site planning. A licensed land surveyor is still required for legal boundary work, but for most construction and development needs, drone mapping gets you fast, reliable measurements.",
  },
  {
    q: "How long does it take to map a site with a drone?",
    a: "The flight itself is quick — often under 30 minutes for a typical site — while the photogrammetry processing that turns images into a map and 3D model usually finishes within a few hours. Contact us for a quote and we can scope the turnaround for your project.",
  },
  {
    q: "Do you need an FAA-certified pilot to fly a mapping mission?",
    a: "Yes. Any drone flight flown for a business purpose, including aerial mapping and surveying, requires an FAA Part 107-certified pilot. Hiring a licensed, insured operator keeps your project compliant and your deliverables dependable.",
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
        : "/blog/drone-mapping-and-surveying";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "What Is Drone Mapping and Surveying?",
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4u",
      },
      publisher: {
        "@type": "Organization",
        name: "Drone Ops 4u",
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
                <span className="text-white whitespace-nowrap">Mapping</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Mapping
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">9 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  What Is Drone Mapping and Surveying?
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
                aria-label="Aerial drone view of a construction site in El Paso, Texas used for drone mapping and surveying"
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
                  If you&apos;ve ever looked at a construction site, a piece of
                  land, or a sprawling commercial roof and wished you had an
                  accurate map of it — drawn to scale, measurable, and up to date
                  — <strong className="text-crest-deep">drone mapping and
                  surveying</strong> is how you get it. Instead of a survey crew
                  walking the property for days, a drone flies the site in
                  minutes and turns hundreds of images into precise, data-rich
                  maps. Here&apos;s what it is, how it works, and where it pays
                  off for El Paso builders, developers, and property owners.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Drone Mapping and Surveying Actually Is
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A regular aerial photo is just that — one image taken from
                  above. It looks impressive, but it can&apos;t be measured. Drone
                  mapping is different: the aircraft captures a series of
                  overlapping photos across the whole site, and specialized
                  software stitches them together into a single, geographically
                  accurate map.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  That distinction is everything. An aerial mapping service gives
                  you deliverables you can actually work with — measure
                  distances, calculate areas and volumes, track changes over
                  time, and share with engineers, architects, and clients. It&apos;s
                  the difference between a nice picture and a piece of
                  engineering data.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Drone Surveying Works, Step by Step
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The process looks simple from the outside, but each stage
                  matters. Here&apos;s the full workflow behind a professional
                  mapping flight.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Step 1: Flight planning
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Before the drone leaves the ground, the operator defines the
                  area to be mapped, sets the flight altitude and path, and plans
                  the image overlap. Ground control points — marked reference
                  points with known coordinates — are often placed across the
                  site so the final map can be tied to real-world accuracy.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Step 2: Capturing overlapping images
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The drone flies a grid pattern, taking photos with significant
                  overlap — usually 70 to 80 percent — between each frame. That
                  overlap is what lets software recognize the same features in
                  multiple images and reconstruct the scene in three dimensions.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Step 3: Photogrammetry processing
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is where <strong className="text-crest-deep">UAV
                  photogrammetry</strong> does its work. The software identifies
                  matching points across the image set, calculates the camera
                  positions, and builds a dense geometric model of the site —
                  turning a folder of photos into structured, measurable data.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Step 4: The deliverables
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The processing produces several outputs: an{" "}
                  <strong className="text-crest-deep">orthomosaic map</strong> (a
                  single, distortion-free, top-down image that acts like a
                  current satellite view of your site), a{" "}
                  <strong className="text-crest-deep">3D model</strong> you can
                  rotate and inspect from any angle, and a{" "}
                  <strong className="text-crest-deep">point cloud</strong> — a
                  dense cloud of measured points that represents the site&apos;s
                  exact surface and elevation.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Industries Use Drone Mapping and Surveying
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone surveying has spread across almost every industry that
                  manages land, buildings, or infrastructure.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Construction and land development
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Builders use recurring maps to track progress, verify grade and
                  earthwork, calculate cut-and-fill volumes, and document each
                  phase. It replaces slow manual measurement with a fast,
                  repeatable snapshot of the whole site.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Real estate and property
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Accurate site maps help list large parcels, plan subdivisions,
                  and give buyers and investors a clear, measured view of the
                  land — far more informative than ground-level photos alone.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Agriculture
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Growers use aerial maps to measure field acreage, spot drainage
                  and irrigation issues, and monitor crop health across a large
                  area quickly.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Roofing
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Roofers take measurements from aerial maps and 3D models to
                  calculate materials and square footage accurately, cutting down
                  on site visits and costly mistakes.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Drone Surveying vs. Traditional Land Surveying
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Traditional land surveying relies on field crews walking the
                  property with tripods, GPS equipment, and rods. It&apos;s proven
                  and precise, but a full survey of a large site can take days and
                  carries real cost. Drone mapping covers the same ground in a
                  fraction of the time, with far less disruption.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  On accuracy, a well-flown drone mission with ground control
                  points can reach within a few centimeters — plenty for progress
                  tracking, volume calculations, and site planning. One important
                  note: for legal boundary determinations, courts and title work
                  still require a licensed land surveyor. Drone mapping isn&apos;t
                  meant to replace that; it&apos;s a faster, data-rich option for
                  the operational and documentation needs that come up far more
                  often. Our{" "}
                  <Link
                    to="/blog/construction-site-drone-monitoring-el-paso-tx"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    construction site drone monitoring
                  </Link>{" "}
                  guide shows how recurring flights compound that value over the
                  life of a project.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Get Accurate Aerial Maps for Your El Paso Project
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Whether you&apos;re tracking a build, mapping a parcel, or
                  documenting a commercial property, drone mapping turns a site
                  into usable data — fast, accurate, and easy to share with your
                  team. From <strong className="text-crest-deep">aerial mapping
                  services</strong> to full photo and video coverage, our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial drone services
                  </Link>{" "}
                  cover the whole range of aerial work El Paso businesses need.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </Link>{" "}
                  is your local, FAA-certified aerial partner in El Paso. If
                  you&apos;re ready to see your site mapped with precision,{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    contact us for a quote
                  </Link>{" "}
                  and we&apos;ll scope out exactly what your project needs.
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
                  Turn your site into accurate aerial data.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Let Drone Ops 4U map your El Paso site with measurable,
                  shareable deliverables — flown by licensed, insured pilots.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Get a quote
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