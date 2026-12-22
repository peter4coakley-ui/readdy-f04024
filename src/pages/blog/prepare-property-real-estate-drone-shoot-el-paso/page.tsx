import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "How to Prepare for a Real Estate Drone Shoot in El Paso";
const DESCRIPTION =
  "A practical checklist to get an El Paso property ready for drone photography — cars, gates, yards, pools, timing and light — so the aerial shoot sells the listing.";
const H1 = "How to Prepare a Property for a Real Estate Drone Shoot in El Paso";
const PUBLISHED = "2026-11-11";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";

const faqs = [
  {
    q: "Do I need to be at the property during the drone shoot?",
    a: "No. Once access is sorted — a gate code, a lockbox, or someone on site who can open up — the shoot runs without you. Plenty of our real estate shoots happen while the agent is at another showing. What does help is a phone number we can reach on the day in case a gate code doesn't take or a neighbor has moved a car into the driveway.",
  },
  {
    q: "How far in advance should I book a real estate drone shoot?",
    a: "As soon as the listing date is firm. Aerial work depends on weather and light, and the best windows fill first — especially around the golden-hour slots most listings want. Booking early also leaves room to move the flight a day or two if El Paso wind or dust rolls in, without pushing your photos past the day the listing goes live.",
  },
  {
    q: "Can you shoot a property that still has tenants living in it?",
    a: "Yes, and it happens often. The prep list just needs to reach the tenant, not only the owner — the vehicles, bins, and patio furniture in the aerial frames are usually theirs. Give them a day's notice in writing, tell them roughly when the drone will be overhead, and ask that pets stay inside during the flight.",
  },
  {
    q: "What if the yard or landscaping isn't finished yet?",
    a: "Shoot anyway, and shoot again later if the listing timeline allows. Bare dirt and unfinished landscaping read honestly from the air, and buyers respond to honesty better than to a photo that dodges the back lot. If the property is mid-renovation, we can frame the finished elevations and leave the work zone out of the hero shots.",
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
        : "/blog/prepare-property-real-estate-drone-shoot-el-paso";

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
                aria-label="Aerial view of an El Paso residential neighborhood showing rooftop lines, driveways, yards and surrounding streets"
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
                  The prep that actually changes an aerial photo is mostly small
                  and unglamorous: clear the driveway, open the gates, get the
                  vehicles and the bins out of frame, tidy the yard and the pool,
                  and book the right time of day for the light and the wind. Most
                  of it happens in the 24 hours before the shoot, and most of it
                  takes less time than cleaning the kitchen for the interior
                  photographer. Here is the checklist we would give a seller in El
                  Paso and what each item is actually fixing.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Prep Matters More From the Air
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A ground photographer frames a shot and crops the rest away. A
                  drone sees the property as a whole object sitting in a
                  neighborhood — rooflines, lot boundaries, the shape of the
                  driveway, what the yard backs onto, how the gate faces the
                  street. There is no crop that saves a photo where the setup
                  wasn&apos;t right.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  That cuts both ways. It means a well-prepped property looks
                  genuinely impressive from above — clean roof, tidy lot, clear
                  approach. And it means the details you would never notice at eye
                  level, like a wheelbarrow beside the garage or a dumpster parked
                  on the pad, become part of the frame. On a 0.2-acre lot in El
                  Paso, the driveway is a large share of what the buyer sees
                  first.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The 24-Hour Checklist
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Run this the evening before. It is ordered roughly by how much
                  each item shows up in the finished photos.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Vehicles, bins and anything on wheels
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Move every car, truck, trailer, boat and ATV off the driveway and
                  out of the street in front of the house. In a lot-and-lot
                  neighborhood, a driveway full of cars reads as a parking
                  problem, and a car parked at the curb hides the one thing you
                  most want visible: how the property meets the street. Trash and
                  recycling bins go behind the gate or into the garage, not at the
                  curb — bin day and shoot day colliding is the single most common
                  missed detail.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Hoses, tools, toys and the garage pad
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Coil hoses, put away the wheelbarrow and the mower, and clear
                  kids&apos; toys and sports gear off the visible grounds. If the
                  garage door is going to be open for any shot, the inside of the
                  garage is now part of the listing photo — worth a two-minute
                  glance. If it&apos;s staying closed, leave it closed for the
                  whole flight so the frame is consistent.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Patio furniture and outdoor living areas
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Arrange the patio furniture rather than leaving it wherever it
                  landed. From above, a covered patio with a table set and chairs
                  pulled out reads as usable space; chairs scattered and a grill
                  shoved in a corner reads as a storage area. Straighten the shade
                  structure and open any umbrellas you want in the shot, because
                  the aerial is where outdoor living space either sells or
                  disappears.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Lawn, weeds and gravel
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Mow and edge if the property has lawn, and pull the obvious
                  weeds out of the rock beds. El Paso&apos;s desert landscaping is
                  mostly gravel and native plantings, which photograph cleanly
                  once it&apos;s raked and swept — dust streaks and footprint
                  trails across gravel show up distinctly from altitude. Sweep the
                  front walk and the drive apron too; pale concrete picks up every
                  mark.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Pool clarity and covers
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  If there&apos;s a pool, this is the item people spend the most
                  time on and get the most from. Shock and run the filter a day or
                  two ahead so the water is clear, not cloudy, and skim the
                  surface on the morning of the shoot. Take the cover off and
                  leave it off for the flight — a covered pool reads as unusable
                  square footage. Clean the deck around it, and clear the floats
                  and nets out of frame.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Roof, mailbox and any signage
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Clear leaves and branches off the roof so shingles read clean.
                  If there&apos;s a for-sale sign, decide in advance whether it
                  stays — it can brand a listing nicely, or date the photo once
                  the property sells. Check the mailbox, the address numbers and
                  any yard sign for damage, and take down temporary banners and
                  contractors&apos; signs.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Access, Gates and the People Around the Property
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This part is coordination rather than cleaning, and it&apos;s
                  where a shoot most often loses ten minutes it didn&apos;t need
                  to.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Send the gate code or access instructions ahead of time, and
                  confirm the code actually works — a stale code on the morning of
                  a shoot is a common snag on gated properties and acreage. Secure
                  pets indoors for the duration; a dog that comes out to investigate
                  the aircraft during a low pass ends the flight. If you want the
                  neighbors&apos; cars moved out of the frame, that conversation
                  needs to happen a day earlier, not when the drone is already up.
                  And if the property is tenant-occupied, forward this checklist to
                  the tenant too — the vehicles and patio furniture belong to them.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  One thing worth flagging before the day: if the property sits
                  near a hospital helipad, a school, or one of the airspace
                  boundaries that run through parts of El Paso near Fort Bliss, say
                  so when you book. Airspace and any HOA or neighborhood
                  restrictions are the pilot&apos;s job to check, but a heads-up
                  early is far more useful than discovering it during pre-flight
                  planning.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Timing, Light and El Paso Weather
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Book the shoot for the light, not for convenience. The same
                  property at 11 a.m. and at golden hour are two different
                  listings: midday sun in El Paso is hard and overhead, which
                  flattens the landscape and throws short, ugly shadows straight
                  down. Early morning and the hour before sunset give long,
                  directional light that models the terrain and makes the Franklin
                  Mountains behind a neighborhood actually read.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Wind and dust matter as much as light here. Spring gusts and
                  blowing dust soften detail and can keep an aircraft on the
                  ground, so a shoot booked with a flexible window of two or three
                  days is far more likely to land a good flight than one locked to
                  a single hour. During monsoon season, afternoon storms build
                  fast — an early slot usually beats an afternoon one. Cloud cover
                  is not the enemy it feels like: a broken sky adds depth to an
                  aerial that a flat blue one can&apos;t.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  For a deeper look at how the schedule and the price interact, see
                  our breakdown of{" "}
                  <Link
                    to="/blog/real-estate-drone-photography-cost-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    what real estate drone photography costs in El Paso
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Who Handles What
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A clean split makes the day simple.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  You or the agent
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Vehicles and bins moved, yard and pool tidied, gates open or the
                  code shared, pets inside, tenant and neighbor notice given, and
                  the key moments you want captured confirmed — the hero
                  elevation, the lot shape, the amenity you&apos;re selling.
                </p>
                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Drone Ops 4U
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Everything else. Pre-flight planning covers scouting the
                  location, checking airspace, weather and lighting before the day,
                  and adjusting the flight plan to the conditions when we arrive.
                  Then capture, then editing — color grading, stabilization and
                  exposure correction — and delivery of web-ready and print-ready
                  files through a private download link, typically within a few
                  days of the shoot. You can walk through each stage on our{" "}
                  <Link
                    to="/process"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    process page
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Good Looks Like on Delivery
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A well-shot El Paso listing comes back with a specific set of
                  frames, not a bag of random angles.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  First, the front elevation and the full lot — a shot that shows
                  the house, the driveway, the yard and the boundary in one frame,
                  so a buyer understands what they&apos;re getting before they
                  read a word of the description. Second, neighborhood context: a
                  wider frame showing the street, the surrounding rooftops, and
                  what the property sits close to. Third, the yard and amenities —
                  pool, patio, shade structure, shop, extra parking — each framed
                  as something usable rather than incidental. And if the shoot was
                  scheduled for it, a golden-hour or twilight frame, which is
                  usually the one that ends up as the listing&apos;s cover photo.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Those are the shots that do the work — and pairing stills with
                  video is often what turns a good listing into one that gets
                  shared. If you&apos;re deciding between the two, our guide to{" "}
                  <Link
                    to="/blog/drone-photography-real-estate"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone photography for real estate listings
                  </Link>{" "}
                  covers what each delivers.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Book the Shoot
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Most of the prep on this list is an evening&apos;s work, and it
                  is the difference between an aerial photo that documents a
                  property and one that sells it. If you want the full picture of
                  what we shoot for listings, the{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    real estate photography and videography services
                  </Link>{" "}
                  page lays it out.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Ready to lock in a date? Send us the address and your listing
                  timeline, and we&apos;ll come back with availability and a quote
                  within one business day —{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    book a shoot or ask a question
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
                  Questions before the shoot.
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
                  Get your listing ready from above.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial photography and 4K property video across El Paso and West
                  Texas — prepped, shot and delivered within a few days.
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