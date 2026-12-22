import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Video for Social Media Marketing | El Paso TX";
const DESCRIPTION =
  "Learn how to use drone video for social media marketing that actually gets engagement — the best formats, what to shoot, and how aerial footage grows your reach.";
const PUBLISHED = "2026-09-21";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "How much does drone video cost for social media?",
    a: "Short social clips typically start around a few hundred dollars for a simple shoot, and pricing scales with flight time, editing complexity, and how many versions you need. Our full breakdown lives in our aerial drone video cost guide.",
  },
  {
    q: "Do I need a license to post drone videos?",
    a: "You personally don't need one to post footage, but the person flying the drone for a business purpose does. Any commercial flight requires an FAA Part 107-certified pilot, regardless of where the video ends up.",
  },
  {
    q: "How long should a social media drone video be?",
    a: "Aim for 15–30 seconds for Reels, TikTok, and YouTube Shorts, and keep longer horizontal edits under 90 seconds for Facebook or YouTube. Shorter clips tend to hold attention and get shared more.",
  },
  {
    q: "What is the best drone shot for social media?",
    a: "Reveal shots, top-down looks at a property or lot, and smooth push-in flyovers tend to stop the scroll. Adding a strong opening frame, music, and captions makes the same footage perform far better.",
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
        : "/blog/drone-video-social-media-marketing";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline:
        "How to Use Drone Video for Social Media Marketing That Actually Gets Engagement",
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
                <span className="text-white whitespace-nowrap">
                  Social Media
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Social Media
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  How to Use Drone Video for Social Media Marketing That
                  Actually Gets Engagement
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
                aria-label="Aerial drone video frame captured over El Paso, Texas for social media content"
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
                  Scroll through any feed for thirty seconds and you&apos;ll notice
                  something: the posts that stop your thumb are rarely the
                  ones shot at eye level. Aerial footage has a way of pulling
                  people in before they even realize what they&apos;re looking at.
                  For El Paso real estate agents, business owners, and content
                  creators, drone video for social media marketing isn&apos;t just a
                  nice visual upgrade — it&apos;s one of the most reliable ways to
                  earn attention in a crowded feed. Here&apos;s how to do it well.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Drone Footage Outperforms Ground Shots on Social
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The first reason is simple novelty. We all see the world from
                  six feet off the ground every day, so a ground-level photo
                  feels familiar and easy to skip. An aerial shot shows a
                  property, a storefront, or a landscape from an angle viewers
                  almost never get to see — and that unfamiliarity is exactly
                  what makes them pause.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The second reason is algorithmic. Every major platform —
                  Instagram, TikTok, YouTube, Facebook — prioritizes video over
                  static images, and short-form video most of all. Aerial clips
                  fit that preference perfectly: they&apos;re visual, they move, and
                  they can be trimmed to the exact length each feed rewards.
                  Because they&apos;re visually striking, they&apos;re also far more
                  shareable. People send aerial videos to friends, save them, and
                  repost them in ways they rarely do with ordinary listing
                  photos, and every share pushes your content further into new
                  audiences at no extra cost.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Best Platforms and Formats for Aerial Video
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Where you post matters as much as what you shoot, because each
                  platform rewards a different shape of content.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Vertical video: Reels, TikTok, and Shorts
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Vertical 9:16 is where aerial footage shines brightest right
                  now. Reels, TikTok, and YouTube Shorts all favor vertical, and
                  all reward short clips — aim for 15 to 30 seconds. Shoot
                  vertical-native when you can, and use quick, deliberate
                  movement: a slow reveal, a smooth flyover, or a top-down
                  descent. These platforms reward watch time, so a tight edit
                  that keeps viewers to the end performs far better than a long,
                  slow pan.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Horizontal video: YouTube and Facebook
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Horizontal 16:9 still owns YouTube and Facebook, where viewers
                  are more willing to watch longer. A 60 to 90 second aerial tour
                  works well here — enough time to show context, the
                  surroundings, and the full scope of a property or project.
                  Keep it under two minutes unless there&apos;s a genuinely
                  compelling reason to go longer.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Shoot for Each Business Type
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The right aerial content depends entirely on what you&apos;re
                  trying to sell or show.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Real estate listings
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Show the property in context — the lot size, the neighborhood,
                  the views. A strong{" "}
                  <Link
                    to="/blog/real-estate-drone-photography-sell-faster-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    real estate drone photography
                  </Link>{" "}
                  set gives buyers what ground shots can&apos;t: a sense of place.
                  Lead with a reveal, then show the approach from the street.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Restaurants and storefronts
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Highlight location and atmosphere. A slow rise from the front
                  door to a wider neighborhood view helps people picture
                  visiting, and it&apos;s an easy way to hint at foot traffic,
                  parking, and nearby landmarks.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Construction progress
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Recurring flights over the same site build a compelling
                  time-lapse story. Month-over-month footage shows real progress,
                  and it doubles as marketing for a developer or builder.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Events
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  An aerial pass over a packed event gives a scale and energy
                  crowds never see from the ground. Pair sweeping wide shots with
                  a tight highlight edit for a recap reel that sells the next
                  one.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Make Drone Content Work Harder
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Great footage is only half the job — how you package it decides
                  how it performs.
                </p>
                <ul className="mt-4 space-y-3">
                  <li className="flex gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed">
                    <i className="ri-check-line text-crest-bg mt-1.5"></i>
                    <span>
                      <strong className="text-crest-deep">Open strong.</strong>{" "}
                      The first one to two seconds decide whether anyone keeps
                      watching. Lead with your most striking frame, not a slow
                      fade-in.
                    </span>
                  </li>
                  <li className="flex gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed">
                    <i className="ri-check-line text-crest-bg mt-1.5"></i>
                    <span>
                      <strong className="text-crest-deep">Use music that fits.</strong>{" "}
                      A trending or on-brand track lifts the energy and makes a
                      simple flyover feel intentional.
                    </span>
                  </li>
                  <li className="flex gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed">
                    <i className="ri-check-line text-crest-bg mt-1.5"></i>
                    <span>
                      <strong className="text-crest-deep">Add captions.</strong>{" "}
                      Most people watch with sound off. On-screen text keeps them
                      engaged and makes your message land even on mute.
                    </span>
                  </li>
                  <li className="flex gap-3 text-crest-deep/75 text-base md:text-lg leading-relaxed">
                    <i className="ri-check-line text-crest-bg mt-1.5"></i>
                    <span>
                      <strong className="text-crest-deep">
                        End with a clear call to action.
                      </strong>{" "}
                      Tell viewers exactly what to do next — follow, visit the
                      link, or book a showing.
                    </span>
                  </li>
                </ul>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Hire a Professional Instead of Flying It Yourself
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  It&apos;s tempting to grab a consumer drone and shoot your own
                  content, but the gap between hobby footage and professional
                  work shows up fast. For one, any commercial flight requires an{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    FAA Part 107-certified pilot
                  </Link>
                  , which is the legal baseline for paid content in El Paso and
                  everywhere else.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Beyond compliance, a pro shoots in crisp 4K with carefully
                  planned angles, stable movement, and clean exposure. And they
                  save you the time it takes to learn flight, framing, and
                  editing — hours you could spend running your business. If
                  you&apos;re curious what that level of work costs, our guide to
                  the{" "}
                  <Link
                    to="/blog/aerial-drone-video-cost-el-paso-tx"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    cost of aerial drone video
                  </Link>{" "}
                  breaks it down by project type.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to turn aerial footage into content that grows your
                  reach?{" "}
                  <a
                    href="https://droneops4ullc.com/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </a>{" "}
                  creates scroll-stopping aerial video for El Paso businesses,
                  agents, and creators — shot by licensed, insured pilots.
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
                  Aerial content that stops the scroll.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Let Drone Ops 4U capture the footage that grows your reach —
                  shot, edited, and ready to post.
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