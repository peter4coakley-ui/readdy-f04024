import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import JsonLd from "@/pages/_shared/JsonLd";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const TITLE = "Commercial Drone Photography & Video in El Paso, TX | Drone Ops 4U";
const DESCRIPTION =
  "Aerial photo and video for retail centers, golf courses, hotels, office parks, and developments in El Paso. FAA Part 107 pilots, 4K deliverables, fast turnaround.";

const IMG_COMMERCIAL =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";
const IMG_SUNSET =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp";
const IMG_RESIDENTIAL =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp";

const useCases = [
  {
    icon: "ri-building-2-line",
    title: "Building & campus exteriors",
    text: "Full footprint, roofline and grounds imagery for leasing packets, sales presentations and property listings.",
  },
  {
    icon: "ri-store-2-line",
    title: "Retail centers & plazas",
    text: "Shopping centers photographed with the parking field, drive aisles and site access all in one clear frame.",
  },
  {
    icon: "ri-golf-ball-line",
    title: "Golf & hospitality",
    text: "Courses, hotels and hospitality properties shown at the scale and setting that ground photography cannot reach.",
  },
  {
    icon: "ri-map-2-line",
    title: "Developments & documentation",
    text: "Urban developments and commercial property documented from multiple angles and altitudes.",
  },
  {
    icon: "ri-megaphone-line",
    title: "Advertising & promotion",
    text: "High-resolution stills for print and advertising, plus long-form promotional video for campaigns.",
  },
  {
    icon: "ri-smartphone-line",
    title: "Social media clips",
    text: "Vertical and square clips formatted for the platforms your business actually posts on.",
  },
];

const included = [
  "High-resolution aerial stills from multiple angles and altitudes, edited and color-graded",
  "4K ultra HD video with cinematic reveals and fly-through sequences, stabilized and color-graded",
  "Platform-optimized aspect ratios: 16:9 for web and YouTube, 1:1 and 9:16 for social feeds and Reels",
  "Web-ready and print-ready files delivered through a private download link",
  "Social media clips can be delivered within 48 hours of the shoot",
  "A long-form promotional video is available for businesses that need a single hero piece",
];

const steps = [
  {
    n: "01",
    title: "Consultation and booking",
    time: "Same-day response",
    text: "You describe the property, timeline and goals. A package is recommended and the flight date is locked in.",
  },
  {
    n: "02",
    title: "Pre-flight planning",
    time: "1-2 days",
    text: "The location is scouted and airspace, weather and lighting conditions are checked before anything leaves the ground.",
  },
  {
    n: "03",
    title: "Aerial capture",
    time: "1-2 hours on site",
    text: "On shoot day the flight captures the angles, altitude and motion that best show the property.",
  },
  {
    n: "04",
    title: "Professional editing",
    time: "2-3 days",
    text: "Every frame is color-graded, stabilized and corrected for exposure and clarity.",
  },
  {
    n: "05",
    title: "Delivery",
    time: "Private link",
    text: "Final photos and video arrive in web-ready and print-ready formats through a private download link.",
  },
];

const faqs = [
  {
    q: "Do you need special clearance to fly near Fort Bliss?",
    a: "Airspace around Fort Bliss and the surrounding military installations is restricted. A Part 107 pilot checks that airspace before the flight and requests FAA authorization where it is required, which is part of pre-flight planning rather than an afterthought.",
  },
  {
    q: "Can you photograph a commercial property while it is still under construction?",
    a: "Yes. Construction progress is a separate service with scheduled visits, consistent framing for comparison over time, and phase-by-phase photo and video reports, with a time-lapse edit available when the project finishes.",
  },
  {
    q: "Do we receive files for both web and print?",
    a: "Yes. Stills come back in high resolution and in formats suited to web and print use, and video is delivered in web and broadcast formats.",
  },
  {
    q: "What areas do you cover?",
    a: "El Paso, Texas and surrounding West Texas areas.",
  },
  {
    q: "Can we get vertical clips for social media in the same shoot?",
    a: "Yes. Vertical 9:16 and square 1:1 clips can be captured and formatted alongside the standard 16:9 wide shots, and social clips can be delivered within 48 hours of the shoot.",
  },
];

const trustQuestions = [
  "Is the pilot FAA Part 107-certified, and can they show the certificate number and current insurance?",
  "What is on the shot list — which sides of the building, which approaches, and whether neighbors or site boundaries should be included or kept out?",
  "What deliverables come back: resolution, aspect ratios, file types, and whether both web and print versions are included?",
  "What is the turnaround, and can social clips be delivered sooner than the full edit?",
  "Can they fly the airspace around the specific site, and does that require additional authorization or planning time?",
];

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white border border-black/5 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-4 text-left px-6 py-5 cursor-pointer hover:bg-crest-cream/60 transition-colors"
      >
        <h3 className="font-display text-lg md:text-xl text-crest-deep leading-snug">
          {q}
        </h3>
        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-crest-cream text-crest-deep shrink-0 mt-0.5">
          <i className={`text-base ${open ? "ri-subtract-line" : "ri-add-line"}`}></i>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 -mt-1">
          <p className="text-crest-deep/70 text-base leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function CommercialDronePhotographyPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Commercial Drone Photography & Video",
      serviceType: "Commercial drone photography and videography",
      description: DESCRIPTION,
      areaServed: "El Paso, Texas and surrounding West Texas",
      provider: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
        email: "hello@droneops4u.com",
        url: "https://droneops4ullc.com",
      },
      url: "https://droneops4ullc.com/commercial-drone-photography-el-paso",
    }),
    []
  );

  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        keywords="commercial drone photography El Paso, commercial aerial video El Paso TX, drone photography for businesses El Paso, retail center drone video, golf course aerial photography"
      />
      <JsonLd id="commercial-service" data={jsonLd} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Commercial aerial work"
          title={
            <>
              Commercial Drone
              <br />
              <span className="text-crest-lime">Photography &amp; Video</span>
              <br />
              in El Paso, TX
            </>
          }
          description="The full building footprint, the parking field, and how the site sits against the road and the surrounding neighborhood — captured for retail centers, golf courses, hotels, office parks and developments across El Paso."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Commercial Drone Photography" },
          ]}
          meta={[
            { label: "Video", value: "4K" },
            { label: "Pilot", value: "Part 107" },
            { label: "Social clips", value: "48 hr" },
            { label: "Service area", value: "El Paso" },
          ]}
          accentImage={IMG_COMMERCIAL}
        />

        {/* Intro */}
        <section className="bg-crest-cream py-14 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <FadeUp className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Why commercial
                  aerial content
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  A view of your property that ground cameras cannot reach.
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-5">
                  Commercial drone photography and video gives El Paso businesses a
                  view of their property that ground-level cameras cannot reach —
                  the full building footprint, the parking field, how the site sits
                  against the road and the surrounding neighborhood. Drone Ops 4U
                  LLC photographs and films retail centers, golf courses,
                  hospitality properties, office parks and urban developments
                  across El Paso and surrounding West Texas, delivering 4K video
                  and high-resolution stills for advertising, leasing packets,
                  presentations and social media. Every flight is planned in
                  advance, flown by an FAA Part 107-certified pilot, and edited into
                  web-ready and print-ready files.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  It is one of the six service lines we run — the full range is on
                  our{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial marketing service page
                  </Link>
                  , and you can see{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    past aerial work in the portfolio
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp delay={0.1} className="lg:col-span-5">
                <div
                  className="w-full h-[280px] md:h-[380px] rounded-xl bg-cover bg-center border border-black/5"
                  role="img"
                  aria-label="Aerial view of a commercial intersection in El Paso showing retail development, parking areas and surrounding land"
                  style={{ backgroundImage: `url(${IMG_COMMERCIAL})` }}
                />
                <p className="text-crest-deep/55 text-xs mt-3">
                  Commercial aerial survey — El Paso, TX
                </p>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="bg-white py-14 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> Where it gets used
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                What commercial aerial content is used for.
              </h2>
            </FadeUp>

            <Stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-9"
              stagger={0.07}
            >
              {useCases.map((u, i) => (
                <StaggerItem key={u.title} className="min-w-0">
                  <div className="h-full bg-crest-cream border border-black/5 rounded-lg p-6 hover:border-crest-lime/60 transition-colors">
                    <div className="w-11 h-11 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                      <i className={`${u.icon} text-lg`}></i>
                    </div>
                    <div className="flex items-center gap-2 mt-5">
                      <span className="text-xs font-semibold tracking-widest text-crest-deep/40">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-lg md:text-xl text-crest-deep leading-snug">
                        {u.title}
                      </h3>
                    </div>
                    <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">
                      {u.text}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp delay={0.1}>
              <p className="text-crest-deep/70 text-base leading-relaxed mt-7 max-w-3xl">
                If you are weighing up whether it is worth it at all,{" "}
                <Link
                  to="/blog/commercial-drone-services-benefits"
                  className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                >
                  the benefits of commercial drone services
                </Link>{" "}
                breaks down where aerial content saves time and money versus
                ground-level photography and traditional site visits.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-crest-cream py-14 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <FadeUp className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Deliverables
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  What is included in a commercial shoot.
                </h2>
                <p className="text-crest-deep/70 text-base leading-relaxed mt-4">
                  Every commercial shoot comes back as a usable set — stills,
                  video, and the aspect ratios your platforms actually need — not
                  a folder of raw files.
                </p>
                <div
                  className="w-full h-[220px] md:h-[280px] rounded-xl bg-cover bg-center border border-black/5 mt-7"
                  role="img"
                  aria-label="Aerial drone view of an El Paso commercial property at sunset showing retail development and the surrounding road network"
                  style={{ backgroundImage: `url(${IMG_SUNSET})` }}
                />
              </FadeUp>

              <div className="lg:col-span-7">
                <Stagger className="space-y-3" stagger={0.06}>
                  {included.map((item) => (
                    <StaggerItem key={item}>
                      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-lg px-5 py-4">
                        <span className="w-6 h-6 flex items-center justify-center rounded-full bg-crest-lime text-white shrink-0 mt-0.5">
                          <i className="ri-check-line text-xs"></i>
                        </span>
                        <p className="text-crest-deep/80 text-sm md:text-base leading-relaxed">
                          {item}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>

                <FadeUp delay={0.15}>
                  <p className="text-crest-deep/70 text-base leading-relaxed mt-6">
                    Social clips are cut in vertical and square formats alongside
                    the wide shots — the approach is covered in more depth in{" "}
                    <Link
                      to="/blog/drone-video-social-media-marketing"
                      className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                    >
                      using drone video for social media marketing
                    </Link>
                    .
                  </p>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-crest-deep py-14 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> How it works
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-white leading-tight mt-4">
                How a commercial shoot works.
              </h2>
              <p className="text-white/65 text-base leading-relaxed mt-4 max-w-2xl">
                Five steps, the same on every job — from the first call to the
                private download link.
              </p>
            </FadeUp>

            <Stagger className="mt-9 space-y-3" stagger={0.07}>
              {steps.map((s) => (
                <StaggerItem key={s.n}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start bg-white/5 border border-white/10 rounded-lg px-5 py-5 md:px-6">
                    <div className="md:col-span-3 flex items-center gap-3">
                      <span className="font-display text-2xl text-crest-lime leading-none">
                        {s.n}
                      </span>
                      <h3 className="font-display text-lg md:text-xl text-white leading-snug">
                        {s.title}
                      </h3>
                    </div>
                    <p className="md:col-span-7 text-white/65 text-sm md:text-base leading-relaxed">
                      {s.text}
                    </p>
                    <div className="md:col-span-2 md:text-right">
                      <span className="inline-block text-[11px] md:text-xs font-semibold tracking-wider uppercase text-crest-lime/90 bg-crest-lime/10 rounded-full px-3 py-1 whitespace-nowrap">
                        {s.time}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp delay={0.1}>
              <div className="mt-7 flex items-start gap-3 border border-crest-lime/30 rounded-lg px-5 py-4 max-w-3xl">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-crest-lime text-white shrink-0 mt-0.5">
                  <i className="ri-time-line text-xs"></i>
                </span>
                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                  Because planning and editing sit on either side of the shoot day,
                  book as early as possible before a launch, lease event or
                  campaign deadline.
                </p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Compliance */}
        <section className="bg-crest-cream py-14 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <FadeUp className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Compliance &amp;
                  airspace
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  Flown legally, checked before takeoff.
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-5">
                  Every Drone Ops 4U flight is flown by an FAA Part 107-certified
                  pilot with full liability coverage. Certification is the legal
                  requirement for any drone flight conducted for business, and it
                  also shows in how a flight is run: pre-flight checks, airspace
                  review and a weather read before takeoff.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  El Paso adds its own consideration — airspace around Fort Bliss
                  and nearby military installations is restricted, so it has to be
                  checked and, where required, authorized before flight. Ask any
                  operator for their Remote Pilot Certificate number (verifiable in
                  the FAA&apos;s public Airman Registry) and proof of current
                  liability insurance.
                </p>
                <Link
                  to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                  className="inline-flex items-center gap-2 text-crest-deep font-semibold text-sm mt-6 cursor-pointer hover:text-crest-bg whitespace-nowrap"
                >
                  Why Part 107 certification matters
                  <i className="ri-arrow-right-up-line"></i>
                </Link>
              </FadeUp>

              <FadeUp delay={0.1} className="lg:col-span-5">
                <div className="bg-white border border-black/5 rounded-xl p-7">
                  <div className="w-11 h-11 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                    <i className="ri-shield-check-line text-lg"></i>
                  </div>
                  <h3 className="font-display text-xl text-crest-deep mt-5">
                    What to verify before you book
                  </h3>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-start gap-2.5 text-sm text-crest-deep/75">
                      <i className="ri-check-double-line text-crest-bg mt-0.5"></i>
                      Remote Pilot Certificate number
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-crest-deep/75">
                      <i className="ri-check-double-line text-crest-bg mt-0.5"></i>
                      Current liability insurance certificate
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-crest-deep/75">
                      <i className="ri-check-double-line text-crest-bg mt-0.5"></i>
                      Airspace authorization for the specific site
                    </li>
                  </ul>
                  <p className="text-crest-deep/55 text-xs leading-relaxed mt-5">
                    Both are available on request before your shoot date.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* What to ask */}
        <section className="bg-white py-14 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <FadeUp className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Buyer checklist
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  What to ask before booking a commercial drone shoot.
                </h2>
                <p className="text-crest-deep/70 text-base leading-relaxed mt-4">
                  Five questions that separate a properly run aerial shoot from an
                  expensive folder of unusable frames.
                </p>
                <div
                  className="w-full h-[200px] md:h-[240px] rounded-xl bg-cover bg-center border border-black/5 mt-7"
                  role="img"
                  aria-label="Aerial drone photo of an El Paso residential neighborhood showing property layouts, streets and green space"
                  style={{ backgroundImage: `url(${IMG_RESIDENTIAL})` }}
                />
              </FadeUp>

              <div className="lg:col-span-7">
                <Stagger className="space-y-3" stagger={0.07}>
                  {trustQuestions.map((q, i) => (
                    <StaggerItem key={q}>
                      <div className="flex items-start gap-4 bg-crest-cream border border-black/5 rounded-lg px-5 py-4">
                        <span className="font-display text-lg text-crest-deep/35 leading-none mt-0.5 w-6 shrink-0">
                          0{i + 1}
                        </span>
                        <p className="text-crest-deep/80 text-sm md:text-base leading-relaxed">
                          {q}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-crest-cream py-14 md:py-20">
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

              <Stagger className="mt-8 space-y-4" stagger={0.05}>
                {faqs.map((f, i) => (
                  <StaggerItem key={f.q}>
                    <FaqItem
                      q={f.q}
                      a={f.a}
                      open={openIndex === i}
                      onToggle={() =>
                        setOpenIndex((prev) => (prev === i ? null : i))
                      }
                    />
                  </StaggerItem>
                ))}
              </Stagger>

              <FadeUp delay={0.1}>
                <p className="text-crest-deep/65 text-sm leading-relaxed mt-6">
                  Tracking a site over time?{" "}
                  <Link
                    to="/blog/construction-site-drone-monitoring-el-paso-tx"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Construction site drone monitoring in El Paso
                  </Link>{" "}
                  explains how scheduled visits and consistent framing work.
                </p>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-lime py-16 md:py-20">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-white leading-tight">
                  Planning a commercial shoot in El Paso?
                </h2>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Email{" "}
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>{" "}
                  or request a quote through the contact page.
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
          <div className="px-6 md:px-12 flex flex-wrap items-center gap-6">
            <FadeUp>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                All drone services
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </FadeUp>
            <FadeUp delay={0.05}>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                See past aerial work
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </FadeUp>
            <FadeUp delay={0.1}>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                Read the FAQ
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}