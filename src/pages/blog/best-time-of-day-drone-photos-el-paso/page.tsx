import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Best Time of Day for Drone Photos in El Paso, TX";
const DESCRIPTION =
  "Why harsh desert light flattens a listing and when drone photos actually look best in El Paso — golden hour, twilight, wind, haze and planning tips.";
const H1 = "Best Time of Day for Drone Photos in El Paso, TX";
const PUBLISHED = "2026-12-10";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "Can you just shoot at whatever time I book?",
    a: "We can, but it changes what the images are useful for. If the slot you have in mind lands at midday, we will tell you that the frames will document the property clearly rather than flatter it, and we may suggest moving the flight a couple of hours. The flight window is the one part of the schedule worth bending for, because it is the only part that cannot be fixed later in editing.",
  },
  {
    q: "What if my listing goes live before golden hour comes around?",
    a: "Say so at booking. Often the answer is a two-part approach — a midday set that gets the listing up immediately, then a golden hour or twilight set added a day or two later once the property is live and can be swapped in as the cover image. What we will not do is promise a soft, warm hero shot from a hard midday flight.",
  },
  {
    q: "Does a cloudy day ruin the shoot?",
    a: "Not necessarily. A thin, high overcast actually softens contrast and removes the hard shadows that midday creates, which can work well for documentation frames. What hurts is a low, heavy, flat cloud deck that drains colour out of everything and leaves the sky looking like grey paper, or a fast-moving storm front that makes flying a bad idea. We watch the forecast during pre-flight planning and will flag either case before you commit.",
  },
  {
    q: "How far ahead should the flight window be booked?",
    a: "The window matters more than the exact day, so book early enough that we can hold two or three candidate mornings or evenings. Golden hour and twilight are narrow — there is no second attempt that day if the wind picks up — so a backup slot in the same week is what protects your deadline. Send the address and the date the assets need to be live and we will come back with what is realistic.",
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
        : "/blog/best-time-of-day-drone-photos-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: H1,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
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
                <span className="text-white whitespace-nowrap">Planning</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Planning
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
                    <i className="ri-sun-line text-lg"></i>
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
                aria-label="Aerial drone photograph of an El Paso neighborhood in low evening light, with long shadows across rooftops, streets and open desert ground"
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
                  For most El Paso listings, the strongest drone photos come in
                  the hour after sunrise and the hour or two before sunset, when
                  the sun sits low and the shadows run long enough to show a
                  building&apos;s shape and the land around it. Twilight is a
                  strong second option for exteriors, pools and hospitality
                  properties, where lit interiors work against a deep sky. Midday
                  is the hardest light of the day — the desert sun sits high,
                  harsh and flat, and everything below it reads like a technical
                  drawing. Wind, dust and summer storms shape the schedule just as
                  much as the sun does. Booking the window is the decision, not an
                  afterthought.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why Desert Light Is Different
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Photography advice written for softer climates does not transfer
                  cleanly to the Chihuahuan Desert, and the difference is not
                  subtle. Here is what actually changes.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  The sun goes high and stays high
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  In El Paso the sun climbs steeply and spends a long stretch of
                  the day almost directly overhead. Light arriving from near
                  vertical casts shadows straight down, which is the worst
                  possible angle for showing shape. A house, a retail centre or a
                  hillside parcel photographed at that angle loses the dimension
                  that makes it interesting — the facade flattens, rooflines
                  disappear into their own footprint, and terrain that has real
                  relief reads as a flat plane.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Hard-edged shadows and high contrast
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Clear desert air means very little diffusion, so shadows have
                  crisp edges and deep values. At midday the gap between a
                  sun-struck roof and a shaded patio can be extreme enough that no
                  single exposure holds both comfortably. Editing can recover a
                  lot, but it cannot invent detail that was never captured — and
                  pushing a hard midday frame too far leaves it looking processed
                  rather than photographed.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Heat shimmer near pavement and roofs
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the one most people do not anticipate. On a warm
                  afternoon, asphalt parking fields, flat commercial roofs and
                  bare ground radiate enough heat to bend the air just above them.
                  From altitude that produces a soft, wobbly distortion across
                  exactly the surfaces you most wanted to show — the lot, the roof,
                  the road frontage. It is worst in the middle of the day and
                  worst over large hard surfaces, which describes a great many
                  commercial properties.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Dust, haze and a very clear sky
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  El Paso&apos;s air is often genuinely clear, which sounds ideal
                  and mostly is — but a completely cloudless sky is also a
                  featureless one. When the upper sky is empty, the top third of
                  an aerial frame becomes flat colour and the eye has nothing to do
                  with it. A few high clouds give the sky structure and give the
                  ground something to be lit against. Blowing dust does the
                  opposite: it kills distance, turns the Franklin Mountains into a
                  grey smear and deposits a film on the lens.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Why a beautiful day can still be bad photo light
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the point worth internalising: weather and light are not
                  the same thing. A cloudless, windless seventy-degree afternoon is
                  a wonderful day to be outside and a poor three hours to fly for
                  exterior hero shots. The conditions that make a day pleasant — a
                  high sun, no cloud, dry air, hard brightness — are close to the
                  list of what flattens an image. Conversely, a slightly hazy
                  morning with a thin high overcast and a low sun can produce the
                  best exterior set of the week.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Golden Hour: The Dependable Window
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Golden hour is the reliable answer, and it happens twice a day.
                  In practice the two are not equal.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Morning versus late afternoon
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Late afternoon gets the attention because the light turns warm
                  and the colours go gold, and it genuinely is beautiful. The
                  trade-off is that afternoon is when wind most often builds and
                  when the ground has spent hours absorbing heat — so the air is
                  less settled and shimmer is more likely. Morning is the
                  quieter, cleaner option more often than not: the ground is still
                  cool, the wind has usually not come up yet, and the air is at its
                  clearest. It also gives the property an untouched look, because
                  nobody has yet parked across the driveway or put the bins out.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Which one you choose should follow the orientation of the
                  property. A building whose best face points east wants morning
                  light; one that faces west wants the evening. That is exactly the
                  kind of thing pre-flight planning settles — we scout the location
                  and work out the lighting before the flight, rather than
                  discovering it on arrival.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Why low sun does so much work
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A low sun rakes across a scene instead of falling onto it. That
                  raking angle throws long shadows, and long shadows are what give
                  an aerial photograph its sense of depth: the ridge behind a
                  property, the fall of a lot, the fact that one side of a
                  building sits higher than the other, the relief in open ground
                  that looked uniform from directly above. It also lets one facade
                  be lit while the adjacent one falls into shade, which is how a
                  viewer reads that a structure has volume rather than being a
                  rectangle.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Which properties benefit most
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Land and ranch parcels gain the most, because terrain, drainage,
                  tracks and fence lines are the entire story and all of them are
                  shadow-dependent. Neighbourhood and residential work benefits
                  strongly too — long shadows reveal street layout, lot spacing and
                  how a house sits against its neighbours, which a flat midday
                  frame reduces to rooftops. Large buildings, commercial sites and
                  multi-building properties need the low angle to read as
                  architecture rather than as a footprint. If you are selling open
                  ground, this is the window you want, and our{" "}
                  <Link
                    to="/blog/aerial-photography-land-ranch-listings-west-texas"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    guide to aerial photography for West Texas land and ranch
                    listings
                  </Link>{" "}
                  goes deeper on what buyers need to see in that terrain.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Twilight: When It Is Worth the Extra Planning
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Twilight is the short stretch after sunset when the sky still
                  holds deep blue and the lights on and inside a building start to
                  register. The window is narrow — often only a few minutes of
                  genuinely good balance before the sky goes black and the ground
                  goes muddy — but when it lands, nothing else looks like it.
                  Interiors glowing through windows, an illuminated facade, a lit
                  pool against dark landscaping: that contrast is the whole point.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Where it earns its place
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Hospitality properties, restaurants and venues are the natural
                  fit, because atmosphere is what they are selling. Apartment
                  communities with landscaped courtyards and lit amenity areas do
                  well with it. Commercial buildings with architectural or accent
                  lighting are a strong case. Any property where the evening
                  experience is part of the offer benefits from showing what it
                  looks like after dark.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Why it needs more planning, and where it does not fit
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Twilight requires coordination that golden hour does not. The
                  lights need to be on, which means someone at the property needs
                  to know to switch them on at the right moment. Exposure balance
                  between a dark sky and bright windows is tighter, so the flight
                  has to be run to a plan rather than improvised. And there is one
                  attempt per evening — if the wind picks up at the wrong time,
                  that evening is gone.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  It is also a poor fit for raw land, ranch parcels and open ground.
                  There is nothing to light, no facade to glow, and by the time the
                  sky is deep blue the terrain has gone to silhouette. For those
                  properties golden hour is the answer and twilight is just a lost
                  evening.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Midday Is Actually Good For
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Midday is not useless — it is just badly suited to one kind of
                  image and well suited to another. The distinction is between
                  photography that is trying to sell a feeling and photography that
                  is trying to record a fact.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  What it does well
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Overhead documentation is the clearest case. Flown straight
                  down, with even light and no long shadows crossing the site, a
                  midday frame gives a clean, unambiguous plan view — useful for
                  site layouts, acreage checks and maps. Construction progress
                  documentation is the same story: what matters there is that
                  every visit looks comparable and the work is clearly visible, not
                  that the light is dramatic, and even light over a bare site is
                  exactly right. Roof condition work benefits too, since a high sun
                  lights an entire roof plane evenly with no shadowed half hiding
                  damage. Our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography and videography services
                  </Link>{" "}
                  cover both the marketing side and the documentation side of this.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  What it is poor for
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Facade beauty shots, hero listing images and anything meant to
                  make a property look desirable. Midday flattens everything it
                  touches: roofs merge into the ground plane, shaded sides go black,
                  landscaping loses its texture, and the heat shimmer mentioned
                  earlier softens precisely the large hard surfaces a commercial
                  property most wants to show. It is also the least forgiving for
                  clutter — with no shadow to hide anything, every bin, hose and
                  patch of bare gravel is evenly lit and equally visible.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  The practical compromise, when a deadline forces a midday slot,
                  is to treat those frames as the documentation set and add a
                  golden hour or twilight flight afterwards for the cover image.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Else Changes the Schedule
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Light is the main variable, but it is not the only one. Any of
                  these can move a flight, and all of them are reviewed during
                  pre-flight planning rather than discovered on site.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Wind
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Steady wind is manageable; gusting wind is not. Gusts produce
                  micro-shakes in footage that stabilization can only partly
                  correct, and they make precise positioning over a boundary line or
                  a building corner unreliable. Wind in El Paso also tends to arrive
                  on a schedule of its own, often building through the afternoon and
                  easing overnight — another reason morning often flies when
                  evening does not.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Summer monsoon storms and dust
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Summer afternoons can build fast-moving storms with almost no
                  warning, and the outflow wind ahead of one is worse for flying
                  than the rain itself. Blowing dust does the same thing more
                  slowly: visibility drops, distant landmarks vanish and the frame
                  goes monochrome brown. Neither is worth forcing, which is why
                  we plan a window rather than a single locked hour wherever a
                  deadline allows.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Heat shimmer
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Covered above but worth repeating as a scheduling item: it is
                  worst over large hard surfaces in the middle of a warm day, so it
                  argues for earlier or later flights on exactly the commercial
                  properties where the parking field and roof are the point.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Cloud cover and shorter winter daylight
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Thin, high cloud can help by softening hard contrast; a low, heavy
                  deck is the opposite, draining colour and flattening the sky into
                  grey. In winter the usable light window compresses at both ends,
                  so an early-afternoon start can leave you flying into flat,
                  failing light. Winter bookings benefit from being tighter about
                  the hour.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Airspace and weather checks before takeoff
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Every one of our flights is planned in advance and every shot is
                  intentional, which means airspace, weather and lighting are
                  assessed before the aircraft comes out of the case. El Paso adds
                  a real constraint here: parts of the city sit close to controlled
                  and restricted airspace associated with the airport and the
                  region&apos;s military installations, and a location that looks
                  clear on a map may need a different plan or additional lead time.
                  That is a planning task, not a same-day one — which is why the
                  process reserves one to two days for it.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Plan a Shoot Around the Light
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  The reason the light window is decided early is structural: it is
                  the only stage of the job that cannot be corrected afterwards. A
                  title can be rewritten, a crop can be changed, an edit can be
                  revised — but a frame shot at the wrong hour stays shot at the
                  wrong hour.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Consultation and booking
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  You describe the property, the timeline and what the assets are
                  for; we recommend a package and lock in a flight date with a
                  response the same day. This is where the light window gets
                  claimed, and it is why booking early matters more than booking
                  precisely. If you only know the week, that is enough to start —
                  we will narrow the hour once the forecast has something to say.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Pre-flight planning and scouting
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Across one to two days we scout the location, check airspace over
                  and around the property, review the weather and work out the
                  lighting for the intended hour. This is where the orientation
                  question gets answered — which face of the building wants morning
                  versus evening — and where a midday slot, if one is unavoidable,
                  gets reframed as a documentation flight rather than a hero set.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Aerial capture in a one to two hour flight
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  On the day, the flight runs one to two hours on site, covering
                  the planned angles, altitudes and motion. The window itself is
                  narrow, so the value of planning shows up here: a flight that
                  knows what it needs gets everything inside the good light, while
                  an improvised one spends the best ten minutes deciding what to
                  shoot. Practically, that means gates open, vehicles moved and the
                  property ready before the light arrives — which is exactly what
                  our{" "}
                  <Link
                    to="/blog/prepare-property-real-estate-drone-shoot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    property preparation checklist
                  </Link>{" "}
                  is for.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Professional editing over two to three days
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Every frame is colour-graded and stabilized, and photos are
                  corrected for exposure and clarity. Good light needs less
                  correction, which is part of why it delivers a better file rather
                  than merely a prettier one — a frame captured with long raking
                  shadows holds detail in both the lit and shaded sides without
                  being pushed.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Delivery through a private link
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Final 4K video and high-resolution photos arrive web-ready and
                  print-ready through a private download link, the same day the
                  edit is finished. The full end-to-end timeline, with what can push
                  it, is covered in{" "}
                  <Link
                    to="/blog/how-long-does-drone-shoot-take-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    how long a drone shoot takes in El Paso
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Matching the Time to the Property
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A quick reference, assuming typical conditions and a property
                  that faces a reasonable direction:
                </p>

                <div className="mt-6 bg-white border border-black/5 rounded-lg overflow-hidden">
                  <div className="divide-y divide-black/5">
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Residential listings
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        Late afternoon golden hour for the hero frames, with
                        morning as the calmer fallback. Long shadows show lot
                        spacing and how the house sits on the street.
                      </p>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Commercial and industrial
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        Golden hour for facades and the hero image; midday for the
                        documentation set covering parking fields, lot layout and
                        roof planes. Avoid the middle of the day for beauty shots.
                      </p>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Apartment communities
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        Twilight is the strongest option where landscaping and
                        amenity lighting exist, backed by a golden hour set for the
                        clean site overview. Coordinate the lights beforehand.
                      </p>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Land and ranch
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        Golden hour, without much competition. Terrain, tracks and
                        fence lines only read properly under a low sun. Twilight is
                        wasted on bare ground.
                      </p>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Events
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        The event sets the hour, not the light. Golden hour and
                        twilight are a bonus when they coincide with the schedule,
                        and we plan coverage around the moments that matter.
                      </p>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="font-display text-lg text-crest-deep">
                        Construction progress
                      </div>
                      <p className="text-crest-deep/70 text-base leading-relaxed mt-1">
                        Deliberately flown in similar light each visit. Consistency
                        beats drama here — comparable frames are what make a
                        progress sequence readable.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-6">
                  If you want to see what the difference looks like rather than read
                  about it, our{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    aerial photography portfolio
                  </Link>{" "}
                  shows recent work from around El Paso, and our existing{" "}
                  <Link
                    to="/blog/drone-photography-cost-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    2026 drone photography cost guide
                  </Link>{" "}
                  covers how the scope of a shoot is priced rather than the hour it
                  is flown.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Short Version
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Book the hour before you book the day. The hour after sunrise and
                  the hour or two before sunset will do more for an exterior aerial
                  set than almost any amount of gear or editing, and midday is
                  worth reserving for the frames where even, honest documentation
                  is the goal. If you are weighing up a specific property, send the
                  address and what the images need to achieve — we will tell you
                  which window we would fly and why.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Drone Ops 4U LLC photographs and films across El Paso, Texas and
                  the surrounding West Texas areas. Email{" "}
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
                    request a quote
                  </Link>{" "}
                  and you will hear back within one business day with availability
                  and pricing.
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
                  Questions about timing.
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
                  Let&apos;s fly the right hour, not just any hour.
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