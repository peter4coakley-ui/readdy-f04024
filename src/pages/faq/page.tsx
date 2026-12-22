import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE =
  "Drone Services FAQ | Aerial Photography and Videography in El Paso, TX";
const DESCRIPTION =
  "Answers about drone photography and aerial video in El Paso, TX — services, FAA licensing, service areas, quotes, turnaround, weather, insurance, and delivery formats.";

const faqs = [
  {
    q: "What drone services does Drone Ops 4U offer in El Paso?",
    a: "We provide professional aerial photography and videography across El Paso, Texas. That includes real estate photography and cinematic property tours, social media drone content for Reels, TikTok, and YouTube, commercial marketing imagery for businesses and developments, construction progress monitoring, and outdoor event coverage. If your project needs an aerial perspective, we can almost certainly shoot it.",
  },
  {
    q: "Are you FAA-certified and licensed to fly commercially?",
    a: "Yes. All of our commercial flights are conducted by FAA Part 107-certified remote pilots. Part 107 is the legal requirement for any drone work done for business in the United States, and every Drone Ops 4U flight is operated under that certification with the required pre-flight checks and airspace awareness.",
  },
  {
    q: "Are you insured?",
    a: "We carry liability coverage for our commercial drone operations and are happy to provide proof of insurance on request before your shoot. For specific coverage limits or a certificate for your records, contact us for a quote and we'll share the details directly.",
  },
  {
    q: "What areas around El Paso do you serve?",
    a: "We fly throughout El Paso and the surrounding West Texas region, including Horizon City, Socorro, Fort Bliss, and communities across El Paso County. If your property or project sits a little outside those areas, reach out — we regularly travel for larger jobs, and travel can be included in your quote.",
  },
  {
    q: "How much does drone photography or drone video cost in El Paso?",
    a: "Pricing depends on the scope of your project — the type of work, the number of photos or the length of the video, editing complexity, and travel distance. Rather than quote a generic number, we build each estimate around your specific needs. Contact us for a quote and we'll put together accurate pricing for your shoot.",
  },
  {
    q: "How do I get a quote and what information should I have ready?",
    a: "Simply reach out through our contact page and tell us about your project. To get you the most accurate quote, it helps to know the location and type of property, whether you need photos, video, or both, the intended use (MLS listing, social media, marketing, documentation), and your ideal timeline. We'll follow up with pricing and available dates.",
  },
  {
    q: "How long does it take to receive my photos and video after a shoot?",
    a: "We know real estate listings and social content move fast, so we prioritize quick turnaround. Typical delivery is within 48 hours for most projects, with shorter options available when deadlines are tight. Exact timing is confirmed when you book so you always know what to expect — contact us for a quote and we'll match a timeline to your schedule.",
  },
  {
    q: "What resolution are the photos and video, and what formats do you deliver?",
    a: "Our imagery is captured and delivered in high resolution, including 4K ultra HD for video. Photos are provided in web- and print-ready formats suitable for MLS listings and marketing, and drone video is delivered in platform-optimized formats — including vertical 9:16 for Reels, TikTok, and Shorts, and widescreen 16:9 for YouTube and websites. We'll confirm the specific deliverables for your project up front.",
  },
  {
    q: "What happens if the weather is bad on my shoot day?",
    a: "Safety comes first, so we don't fly in high winds, rain, or low visibility. If conditions in El Paso aren't safe or would compromise image quality, we'll reach out, reschedule to the next suitable date, and keep you informed along the way. Rescheduling for weather is a normal part of aerial work, and we'll always work to get you the best possible conditions.",
  },
  {
    q: "How should I prepare for my drone shoot?",
    a: "Very little is required on your end. We'll coordinate the timing to catch the best light, usually around golden hour, and handle all flight planning, airspace checks, and equipment. If your property is a real estate listing, clear driveways, tidy outdoor spaces, and closed garage doors photograph best. For events or active sites, just let us know of any scheduling, access, or safety details in advance.",
  },
  {
    q: "Can you shoot both aerial photos and video in a single visit?",
    a: "Absolutely, and combining them is often the most cost-effective approach. A single visit can capture still photography, cinematic property video, and short social clips, giving you a complete set of aerial assets for your listing or campaign. Let us know your goals and we'll build the package around them.",
  },
  {
    q: "How do I book a drone shoot in El Paso?",
    a: "Booking is simple — just get in touch through our contact page with your project details and preferred timing. We'll confirm availability, finalize the scope and quote, and lock in your date. For commercial work we'll also walk you through any airspace considerations so everything is clear before we fly.",
  },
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
          <i
            className={`text-base ${
              open ? "ri-subtract-line" : "ri-add-line"
            }`}
          ></i>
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

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
    []
  );

  return (
    <div className="min-w-0 bg-crest-cream">
      <BlogSeo title={TITLE} description={DESCRIPTION} jsonLd={jsonLd} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="FAQ"
          title={
            <>
              Frequently Asked Questions
              <br />
              <span className="text-crest-lime">
                About Drone Photography and Videography
              </span>
              <br />
              in El Paso, TX
            </>
          }
          description="Everything you need to know about aerial photography El Paso TX projects — our services, FAA certification, service areas, pricing, turnaround, and delivery. Don't see your question? Reach out and we'll answer it directly."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "FAQ" },
          ]}
          meta={[
            { label: "Questions answered", value: `${faqs.length}` },
            { label: "Service area", value: "El Paso" },
            { label: "Video resolution", value: "4K" },
            { label: "Certification", value: "Part 107" },
          ]}
        />

        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <div className="max-w-3xl mx-auto">
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Common
                  questions
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  Drone photography El Paso, answered.
                </h2>
                <p className="text-crest-deep/70 text-base leading-relaxed mt-4">
                  Drone Ops 4U handles aerial photography and drone video El
                  Paso clients rely on for real estate, marketing, construction,
                  and events. Here are the questions we hear most often.
                </p>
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
            </div>
          </div>
        </section>

        <section className="bg-crest-deep py-16 md:py-20">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                  Still have a question?
                </h3>
                <p className="text-white/65 mt-2 max-w-2xl">
                  Tell us about your project and we&apos;ll answer it directly —
                  with a clear quote for your El Paso shoot.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-lime text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
              >
                Contact us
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
                Explore our services
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </FadeUp>
            <FadeUp delay={0.05}>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                Read our aerial guides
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