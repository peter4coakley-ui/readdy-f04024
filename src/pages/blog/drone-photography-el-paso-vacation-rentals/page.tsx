import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Photography for El Paso Vacation Rentals";
const DESCRIPTION =
  "How aerial photos and video help El Paso short-term rentals stand out, what shots matter most, and how professional drone coverage works from booking to delivery.";
const PUBLISHED = "2026-10-27";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Can you shoot while guests are staying at the property?",
    a: "Yes, with a little coordination. We schedule around your booking calendar and work within a short window so guests aren't disrupted. If the property is occupied, let us know in advance and we'll plan the flight path and timing around it.",
  },
  {
    q: "What happens if the weather doesn't cooperate on shoot day?",
    a: "We check the forecast during pre-flight planning and reschedule if wind, dust, or storms would hurt the footage. El Paso wind is the usual culprit — aerial work needs calm air for stable, usable video, so a rescheduled shoot is always better than a shaky one.",
  },
  {
    q: "Can you photograph more than one rental in a single visit?",
    a: "Yes. If you manage several properties in the same part of town, we can plan one trip that covers all of them. It's more efficient for you and it keeps the visual style consistent across your listings, which matters when guests are comparing your units against each other.",
  },
  {
    q: "Do we own the photos and video after delivery?",
    a: "You receive web-ready and print-ready files through a private download link, formatted for your listing platforms and social channels. Ask us about usage details for your specific project when you request a quote and we'll spell it out clearly.",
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
        : "/blog/drone-photography-el-paso-vacation-rentals";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline:
        "Vacation Rental Drone Photography in El Paso: What Actually Helps a Listing",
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
                <span className="text-white whitespace-nowrap">Vacation Rentals</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Vacation Rentals
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Vacation Rental Drone Photography in El Paso: What Actually
                  Helps a Listing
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
                aria-label="Aerial drone photograph of an El Paso residential neighborhood showing the property, streets and mountain views"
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
                  <strong className="text-crest-deep">Vacation rental drone
                  photography</strong> gives a guest the whole picture in a few
                  seconds: the property, the streets around it, the pool, the
                  parking, the mountains behind it. That&apos;s what a booking
                  decision is actually made of. Guests scrolling listings on a
                  phone can&apos;t visit the neighborhood first, so they read
                  surroundings as a signal — is this quiet, is it close to what
                  they came for, does it look like the photos. Ground-level shots
                  can&apos;t show any of that. In El Paso, where open desert and
                  Franklin Mountains views are a genuine selling point, aerial
                  coverage shows what ground photos simply cut out.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Which Aerial Shots Actually Help a Listing
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Not every aerial frame earns its place in your gallery. These
                  are the ones that do real work for a short-term rental.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  A wide establishing shot of the property and its setting
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  One high, angled frame that shows the whole structure, the lot,
                  and what sits behind it. This is your strongest cover photo
                  candidate because it answers &ldquo;what am I renting?&rdquo;
                  and &ldquo;where is it?&rdquo; simultaneously.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Shots that show proximity to amenities and major roads
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Guests want to know how far they are from the things they came
                  for. A frame that includes the nearby shopping center, the
                  highway access, or the open land at the edge of the neighborhood
                  tells them more than any paragraph of description. It also
                  quietly answers the question hosts get asked most: &ldquo;how
                  close is that to this?&rdquo;
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Pool, patio, and outdoor space
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For a rental with a pool or a yard, outdoor space is often the
                  reason someone books. Ground photos struggle here because a
                  yard shot from 5 feet off the ground compresses the space and
                  hides the layout. From above, the guest can see the shape of the
                  pool, how the seating is arranged, whether there&apos;s shade,
                  and how much privacy the yard actually offers.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Parking
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Parking is a quiet deal-breaker in short-term rentals, and
                  it&apos;s almost never shown well. An aerial frame showing the
                  driveway, the carport, and where a second vehicle fits prevents
                  the message that arrives at 10 p.m. on check-in night.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The surrounding landscape
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is where El Paso properties have an advantage most markets
                  don&apos;t. A shot that puts the desert, the mountain silhouette,
                  or the city grid in the background sells the setting, not just
                  the building. Guests traveling here for the landscape notice.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Vertical Clips Matter for Social and Travel Discovery
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A lot of guests find rentals somewhere other than the booking
                  platform — through a short vertical clip on Instagram or TikTok,
                  a travel roundup, or a friend&apos;s story. Vertical 9:16
                  footage is the format those surfaces actually reward, and aerial
                  video translates to it unusually well because height is a
                  natural vertical composition: the sky above, the property and
                  grounds below.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Practically, that means shooting for both from day one rather
                  than cropping later. Our shoots deliver 4K footage in vertical
                  and horizontal versions formatted for Instagram, TikTok,
                  Facebook, and YouTube, so one flight gives you a gallery asset
                  and a social asset instead of one or the other. If social is the
                  priority for your property, our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    social media drone content
                  </Link>{" "}
                  coverage is built around that.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Shoot for the Listing vs. What to Shoot for Social
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The two aren&apos;t the same job, and treating them as one is
                  the most common missed opportunity we see. Listing platforms
                  reward clarity and completeness: a clean, well-ordered gallery
                  that answers every practical question. Social rewards motion and
                  a hook in the first second.
                </p>
              </FadeUp>

              <FadeUp>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white border border-black/5 rounded-lg p-6">
                    <h3 className="font-display text-lg text-crest-deep">
                      For the listing
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-crest-deep/70 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Wide establishing shot of house, lot, and setting
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Framed shots showing nearby amenities and road access
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Pool, patio, and yard layout from above
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Parking and driveway clarity
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Landscape and mountain background frames
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white border border-black/5 rounded-lg p-6">
                    <h3 className="font-display text-lg text-crest-deep">
                      For social
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-crest-deep/70 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        A rising reveal of the property in the first second
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Pull-back shots that end on the landscape
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Vertical 9:16 versions of the best moments
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Short clips sized for Reels, TikTok, and Shorts
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-crest-lime mt-0.5"></i>
                        Seasonal refreshes for repeat posting
                      </li>
                    </ul>
                  </div>
                </div>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Prepare the Property Before a Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Aerial footage is unforgiving in a specific way: it shows the
                  whole property at once, including everything you meant to move
                  first. Fifteen minutes of prep changes the deliverable more than
                  any editing choice.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Clean the exterior and the yard
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  From above, clutter reads as clutter. Hoses, bins, toys, and
                  stray equipment are all visible in a wide frame. Clean the patio,
                  clear the yard, and make sure the roof and driveway are free of
                  debris.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Move the cars
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Unless a vehicle is part of the rental offer, move it out of
                  frame. A car parked in the driveway blocks the exact area guests
                  are trying to evaluate, and it dates the shoot the moment you
                  change vehicles.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Clear the pool and water features
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Skim the surface and make sure covers, floats, and cleaning
                  equipment are put away. Water is one of the first things a
                  guest&apos;s eye lands on in an aerial photo, so it needs to look
                  inviting, not mid-maintenance.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Shoot at the right time of day
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso light is harsh in the middle of the day, and hard
                  shadows flatten the property. Early morning or the hour before
                  sunset gives softer light, longer shadows that reveal the shape
                  of the lot, and — in the evening slot — a warmer look that
                  photographs beautifully. We factor this into pre-flight planning
                  along with airspace and weather, so the shoot is scheduled
                  around the light rather than around convenience.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What a Professional Drone Shoot Involves
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If you haven&apos;t hired aerial coverage before, here&apos;s the
                  actual shape of it. It starts with a consultation and booking
                  where we talk through the property, what you want the footage to
                  do, and when it needs to be live. Then pre-flight planning: we
                  scout the location, check airspace, and pick the window for
                  weather and lighting.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  On shoot day the aerial capture runs roughly one to two hours
                  depending on the property and how many angles you need.
                  Everything is flown by a certified, insured{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    FAA Part 107 pilot
                  </Link>
                  , which matters if a guest, neighbor, or platform ever raises a
                  question about how the footage was captured. Editing follows —
                  color grading, stabilization, and exposure correction — usually
                  two to three days. Delivery arrives as web-ready and print-ready
                  files through a private download link, at 4K Ultra HD for video
                  and high resolution for stills.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  One thing worth planning for: a single shoot is more efficient
                  than three. If you have multiple units, book them together and
                  we can often cover them in one trip, keeping the visual style
                  consistent across your listings — helpful when a guest is
                  comparing your properties against each other. You can see how
                  that looks in our{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    El Paso portfolio
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What to Do With the Footage After Delivery
                </h2>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Order the gallery deliberately, and pick the right cover
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Lead with the establishing aerial — it&apos;s the frame that
                  makes someone stop scrolling. Then move to the outdoor and
                  amenity shots, then practical details like parking, then
                  interior and lifestyle images if you have them. The cover photo
                  should be the aerial establishing shot, not an interior: guests
                  are choosing a place and a location, and the aerial answers both
                  at thumbnail size.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Cut short-form clips for social
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Use the vertical versions rather than cropping the horizontal
                  ones. Post one clip per key selling point — the pool, the view,
                  the proximity to what guests came for — instead of one long
                  montage. Short, single-idea clips hold attention far better, and
                  you can reuse the same footage across several posts.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Refresh seasonal shots
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso looks different across the year, and stale photos are
                  easy for guests to spot. A refreshed set at the start of your
                  busy season — even if only the establishing shot and one social
                  clip are new — keeps the listing current and gives you something
                  fresh to post.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Book Aerial Coverage for Your El Paso Rental
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Drone Ops 4U LLC is an El Paso-based aerial photography and
                  videography company serving El Paso and the surrounding West
                  Texas area. If you host a short-term rental and want coverage
                  that shows the property the way a guest actually evaluates it,
                  send the address and a sense of your timeline to{" "}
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
                  . We reply within one business day with a custom quote and
                  availability.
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
                  Host questions.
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
                  Show guests the whole property.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial photos and 4K video that show the setting, the space, and
                  the views — delivered in about a week, start to finish.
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