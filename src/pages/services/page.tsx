import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem, SlideUpLine } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const services = [
  {
    code: "01",
    title: "Real Estate Photography",
    summary:
      "Aerial stills that showcase a property's full scale, surroundings, and unique selling points from perspectives ground cameras cannot achieve.",
    bullets: [
      "High-resolution photos in multiple formats for MLS and print",
      "Golden hour and midday shooting options",
      "Full property overview and detail captures",
      "Editing and color grading included",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp",
    tags: ["Residential", "Commercial", "Land"],
  },
  {
    code: "02",
    title: "Real Estate Videography",
    summary:
      "Cinematic aerial tours and walk-through videos that give buyers a true sense of place, scale, and neighborhood before they ever step foot on a property.",
    bullets: [
      "4K ultra HD video capture",
      "Cinematic reveals and flythrough sequences",
      "Professional color grading and stabilization",
      "Delivery in web and broadcast formats",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp",
    tags: ["4K Video", "Property Tours", "Listings"],
  },
  {
    code: "03",
    title: "Social Media Drone Content",
    summary:
      "Eye-catching vertical and horizontal drone clips formatted for Instagram Reels, TikTok, Facebook, and YouTube to maximize engagement and reach.",
    bullets: [
      "Platform-optimized aspect ratios (9:16, 1:1, 16:9)",
      "Short-form clips for Reels and TikTok",
      "Branded intro and outro options",
      "Delivered within 48 hours of shoot",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp",
    tags: ["Instagram", "TikTok", "YouTube"],
  },
  {
    code: "04",
    title: "Commercial Marketing",
    summary:
      "Professional aerial imagery for businesses, retail centers, golf courses, hospitality properties, and urban developments.",
    bullets: [
      "Architecture and campus aerial mapping",
      "Retail and commercial property documentation",
      "High-quality photos for advertising and print",
      "Long-form promotional video available",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp",
    tags: ["Business", "Architecture", "Advertising"],
  },
  {
    code: "05",
    title: "Construction Progress",
    summary:
      "Regular aerial documentation of your project from groundbreaking to completion — perfect for stakeholder reporting and time-lapse potential.",
    bullets: [
      "Scheduled weekly or monthly site visits",
      "Consistent framing for comparison over time",
      "Phase-by-phase photo and video reports",
      "Time-lapse edit available upon project completion",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp",
    tags: ["Documentation", "Progress", "Time-Lapse"],
  },
  {
    code: "06",
    title: "Event Aerial Coverage",
    summary:
      "Capture outdoor events, gatherings, and festivals from breathtaking angles that ground cameras and spectators never get to see.",
    bullets: [
      "Outdoor events of all sizes",
      "Live coverage and highlight reel delivery",
      "Drone operator coordination with event staff",
      "Edited delivery within 48 hours",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp",
    tags: ["Events", "Festivals", "Outdoor"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="Drone Services in El Paso, TX | Aerial Photography & Video"
        description="Explore six aerial drone services in El Paso, TX — real estate photography, videography, social media, commercial marketing, construction progress and events."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Services & capabilities"
          title={
            <>
              Six ways we take
              <br />
              <span className="text-crest-lime">your content sky-high.</span>
            </>
          }
          description="From real estate aerials that sell properties faster to social media clips that stop the scroll — Drone Ops 4U brings the right perspective for every project."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Services" },
          ]}
          meta={[
            { label: "Service types", value: "6" },
            { label: "Video resolution", value: "4K" },
            { label: "Delivery time", value: "48 hr" },
            { label: "Service area", value: "El Paso" },
          ]}
        />

        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12 space-y-10">
            {services.map((s, i) => (
              <FadeUp key={s.code} y={40}>
                <article
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-white rounded-xl overflow-hidden border border-black/5"
                >
                  <div
                    className={`lg:col-span-5 h-64 lg:h-auto min-h-[320px] ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    } bg-cover bg-center`}
                    style={{ backgroundImage: `url(${s.image})` }}
                  />
                  <div className="lg:col-span-7 p-7 md:p-10">
                    <div className="flex items-center gap-3 text-crest-bg/80 text-xs font-semibold tracking-widest">
                      <span>{s.code}</span>
                      <span className="w-6 h-px bg-crest-deep/30" />
                      <span>SERVICE</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl text-crest-deep mt-3 leading-tight">
                      <SlideUpLine as="div">{s.title}</SlideUpLine>
                    </h2>
                    <p className="text-crest-deep/75 text-base mt-3 leading-relaxed">
                      {s.summary}
                    </p>

                    <Stagger className="mt-6 space-y-2.5" stagger={0.06}>
                      {s.bullets.map((b) => (
                        <StaggerItem
                          key={b}
                          className="flex items-start gap-3 text-sm text-crest-deep/80"
                        >
                          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-white shrink-0 mt-0.5">
                            <i className="ri-check-line text-xs"></i>
                          </span>
                          {b}
                        </StaggerItem>
                      ))}
                    </Stagger>

                    <div className="mt-7 pt-5 border-t border-black/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-crest-cream text-crest-deep/80 border border-black/5 whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer whitespace-nowrap hover:text-crest-bg"
                      >
                        Book this service
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        <section className="bg-crest-deep py-14 border-t border-white/5">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white">
                  Not sure which service fits your project?
                </h3>
                <p className="text-white/65 mt-2 max-w-2xl">
                  Send us a quick message and we will recommend the best package for
                  your goals and budget.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-lime text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
              >
                Get a free quote
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </FadeUp>
        </section>
      </main>
      <Footer />
    </div>
  );
}