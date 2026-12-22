import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Why Hire an FAA-Certified (Part 107) Drone Pilot in El Paso";
const DESCRIPTION =
  "Learn why hiring an FAA Part 107-certified, insured drone pilot in El Paso protects your project — legal compliance, safety, insurance, and better results.";
const PUBLISHED = "2026-09-14";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "What is a Part 107 certificate?",
    a: "A Part 107 certificate is an FAA-issued Remote Pilot Certificate that legally authorizes its holder to operate drones for commercial purposes. It requires passing an aeronautical knowledge exam covering airspace rules, weather, and safe operating procedures.",
  },
  {
    q: "Do I need a licensed drone pilot for commercial work?",
    a: "Yes. Any drone flight done for business — real estate photography, construction monitoring, marketing, or inspections — requires an FAA Part 107-certified pilot. Flying commercially without one violates federal law.",
  },
  {
    q: "What happens if an unlicensed pilot flies a commercial job?",
    a: "Unlicensed operators face FAA fines that can reach into the thousands of dollars per violation, and their liability insurance is typically voided. That can leave the property owner or client exposed if something goes wrong.",
  },
  {
    q: "How can I verify a drone pilot is FAA-certified?",
    a: "Ask to see their Remote Pilot Certificate and cross-check it with the FAA's public Airman Registry. A reputable operator like Drone Ops 4U will provide proof of certification and insurance on request.",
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
        : "/blog/faa-part-107-licensed-drone-pilot-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline:
        "Why You Should Hire an FAA-Certified (Part 107) Drone Pilot in El Paso",
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4u",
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
                  FAA Part 107
                </span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Compliance
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">8 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  Why You Should Hire an FAA-Certified (Part 107) Drone Pilot in
                  El Paso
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
                aria-label="Aerial drone photograph captured by a licensed pilot over El Paso, Texas"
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
                  If you&apos;re hiring a drone operator in El Paso — for a real
                  estate listing, a construction job, or a marketing campaign —
                  there&apos;s one question that matters more than price or equipment:
                  is the pilot FAA-certified? It&apos;s easy to assume anyone with a
                  drone can do the job, but commercial flight is regulated, and
                  the difference between a licensed pro and a hobbyist with a
                  camera can mean the difference between a smooth, protected
                  project and a costly legal headache. Here&apos;s why FAA Part 107
                  certification should be the first box you check.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What FAA Part 107 Certification Actually Means
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Part 107 is the Federal Aviation Administration&apos;s legal
                  baseline for flying drones commercially. Unlike a hobbyist who
                  flies for fun, a certified pilot has passed a written
                  aeronautical knowledge exam covering airspace classification,
                  weather, crew resource management, and federal operating rules.
                  That certification is what makes a drone flight legal when
                  money changes hands — and it&apos;s the dividing line between
                  legitimate commercial work and an unlicensed operation that
                  carries real risk.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-8 mb-3">
                  It&apos;s a legal requirement, not a nice-to-have
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Under FAA rules, any flight conducted for business purposes —
                  real estate photography, roof inspections, construction
                  monitoring, event coverage, or promotional video — requires a
                  Part 107 Remote Pilot Certificate. There&apos;s no gray area here.
                  If you&apos;re paying for the footage, the pilot flying it needs to
                  be licensed.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Legal and Financial Risk of Unlicensed Drone Work
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Hiring an unlicensed operator might look cheaper on paper, but
                  it exposes you to liability that can far outweigh the savings.
                  The FAA enforces commercial drone rules with fines that can
                  climb into the thousands of dollars per violation, and those
                  penalties can extend to the person who commissioned the flight,
                  not just the pilot. Beyond fines, an unlicensed operator&apos;s
                  insurance is frequently voided the moment they fly illegally —
                  which means if something goes wrong, you&apos;re left holding the
                  bag with no coverage to fall back on.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Insurance and Liability: What a Properly Insured Operator
                  Carries
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A professional drone operator doesn&apos;t just hold a certificate —
                  they carry the insurance that makes the job safe for you. A
                  reputable company will have liability coverage that protects
                  against property damage or injury during a flight, and they&apos;ll
                  provide proof of it without hesitation. That coverage is your
                  safety net as a client. When you work with a licensed, insured
                  pilot, you&apos;re not gambling on the hope that nothing goes wrong;
                  you&apos;re protected by a paper trail that a hobbyist simply
                  can&apos;t offer.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Safety and Professionalism in the Air
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Certification also shows up in how a pilot operates. A Part 107
                  pilot performs pre-flight checks, understands airspace
                  restrictions, and reads weather conditions before committing to
                  a flight. That&apos;s especially important here in El Paso, where
                  the airspace near Fort Bliss and the surrounding military
                  installations is restricted and requires careful awareness and,
                  at times, additional authorization. A licensed pilot knows how
                  to check those boundaries and fly safely within them — a
                  hobbyist often doesn&apos;t even know the restriction exists.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Why a Licensed Pro Produces Better Footage
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Legal compliance is the baseline, but it&apos;s not the only reason
                  a certified pilot delivers better results. Professional
                  operators plan their shots, choose the right altitude and
                  angles for the property, and bring the equipment and editing
                  expertise to turn raw footage into polished deliverables. The
                  outcome is aerial imagery that actually helps your project —
                  sharper listings, more compelling marketing content, and
                  cleaner documentation. For a deeper look at what that kind of
                  work unlocks, see our guide to{" "}
                  <Link
                    to="/blog/commercial-drone-services-benefits"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    commercial drone services benefits
                  </Link>{" "}
                  or how we apply it to{" "}
                  <Link
                    to="/blog/construction-site-drone-monitoring-el-paso-tx"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    construction site drone monitoring
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How to Verify a Pilot&apos;s Certification Before You Hire
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Verifying certification is simple and takes minutes. Ask the
                  operator to provide their Remote Pilot Certificate number, then
                  confirm it against the FAA&apos;s public Airman Registry. Request a
                  copy of their current liability insurance and confirm it&apos;s
                  active for commercial drone operations. A professional will
                  provide all of this upfront — if an operator is reluctant to
                  show proof, that&apos;s a red flag worth taking seriously.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  When you&apos;re ready to work with a team that&apos;s fully certified
                  and insured,{" "}
                  <Link
                    to="/"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    Drone Ops 4U
                  </Link>{" "}
                  brings licensed pilots to every El Paso flight. We&apos;ve also
                  written about how certified aerial work{" "}
                  <Link
                    to="/blog/real-estate-drone-photography-sell-faster-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    helps real estate listings sell faster
                  </Link>
                  , and we&apos;re always happy to share proof of certification and
                  coverage before you book.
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
                  Work with a certified, insured pilot.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Every Drone Ops 4U flight is flown by an FAA Part 107-certified
                  pilot with full liability coverage.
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