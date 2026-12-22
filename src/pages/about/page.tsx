import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem, SlideUpLine } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const values = [
  {
    icon: "ri-camera-lens-line",
    title: "Quality First",
    desc: "Every flight, every frame, every edit — we deliver work we are proud to put our name on.",
  },
  {
    icon: "ri-time-line",
    title: "Respect Your Time",
    desc: "We show up on schedule, deliver on deadline, and communicate clearly throughout your project.",
  },
  {
    icon: "ri-map-pin-line",
    title: "Local Knowledge",
    desc: "We know El Paso's airspace, weather patterns, and best angles — so your shoot goes smoothly.",
  },
  {
    icon: "ri-customer-service-line",
    title: "Client Focused",
    desc: "Your goals drive our flight plan. We listen, adapt, and deliver content that matches your vision.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="About Drone Ops 4U | Drone Pilots in El Paso, TX"
        description="Meet Drone Ops 4U — professional drone pilots in El Paso, TX built on quality first, respect for your time, local knowledge and client focus."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Who we are"
          title={
            <>
              Capturing El Paso
              <br />
              <span className="text-crest-lime">from above.</span>
            </>
          }
          description="Drone Ops 4U LLC is an El Paso-based aerial photography and videography company specializing in real estate, social media, and commercial drone content across West Texas."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "About" },
          ]}
          accentImage="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp"
        />

        <section className="bg-crest-cream py-20 md:py-24">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                    <span className="w-6 h-px bg-crest-deep/40" /> Our mission
                  </span>
                </FadeUp>
                <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight mt-5">
                  <SlideUpLine as="div">Show the world</SlideUpLine>
                  <SlideUpLine as="div" delay={0.08}>what they are</SlideUpLine>
                  <SlideUpLine as="div" delay={0.16}>
                    <span className="text-crest-bg">missing</span> from the ground.
                  </SlideUpLine>
                </h2>
              </div>
              <FadeUp delay={0.15} className="lg:col-span-7 text-crest-deep/75 text-lg leading-relaxed space-y-5">
                <p>
                  Drone Ops 4U was founded on a simple belief: the best view of a
                  property, a landscape, or a moment is often the one most people
                  never see. We exist to bring that perspective down to earth
                  and into your marketing.
                </p>
                <p>
                  Based in El Paso, we work with real estate agents, business owners,
                  builders, and content creators who want their visuals to rise above
                  the noise. Every flight is planned with purpose, every shot is
                  composed with care, and every deliverable is polished to perform.
                </p>
                <Stagger className="grid grid-cols-3 gap-3 pt-4" stagger={0.1}>
                  <StaggerItem>
                    <div className="font-display text-2xl md:text-4xl text-crest-bg">4K</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Ultra HD capture
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="font-display text-xl md:text-4xl text-crest-bg break-words leading-tight">El Paso</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Texas-based operations
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="font-display text-2xl md:text-4xl text-crest-bg">Fast</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Quick turnaround times
                    </div>
                  </StaggerItem>
                </Stagger>
              </FadeUp>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-24">
          <div className="px-6 md:px-12">
            <FadeUp className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight max-w-xl">
                What we stand by.
              </h2>
              <p className="text-crest-deep/70 max-w-md text-base leading-relaxed">
                Four principles that guide every flight, every client interaction,
                and every deliverable we send.
              </p>
            </FadeUp>
            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
              {values.map((v) => (
                <StaggerItem
                  key={v.title}
                  className="bg-crest-cream border border-black/5 rounded-lg p-6 hover:border-crest-lime transition-colors"
                >
                  <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                    <i className={`${v.icon} text-xl`}></i>
                  </span>
                  <h3 className="font-display text-xl text-crest-deep mt-5">
                    {v.title}
                  </h3>
                  <p className="text-sm text-crest-deep/70 mt-2 leading-relaxed">
                    {v.desc}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <div className="bg-crest-lime rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-3xl md:text-4xl text-white leading-tight">
                    Ready to elevate your content?
                  </h3>
                  <p className="text-white/80 mt-3">
                    Tell us about your project and we will reply with a custom
                    quote and availability within one business day.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
                >
                  Book a shoot
                  <i className="ri-arrow-right-up-line"></i>
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}