import { useEffect, useState } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const phases = [
  {
    code: "01",
    title: "Consultation & Booking",
    duration: "Same day",
    deliverable: "Confirmed booking",
    desc: "Tell us about your project, property, and goals. We will recommend the right service, give you a quote, and lock in your shoot date.",
    activities: [
      "Free initial consultation by phone or email",
      "Service recommendation and pricing",
      "Date and time selection based on availability and weather",
      "Booking confirmation with shoot details",
    ],
  },
  {
    code: "02",
    title: "Pre-Flight Planning",
    duration: "1–2 days",
    deliverable: "Approved flight plan",
    desc: "We check airspace authorization, study weather forecasts, scout the location, and plan the optimal flight path and shot list for your project.",
    activities: [
      "Airspace and FAA authorization check",
      "Weather window analysis",
      "Location scouting and angle planning",
      "Shot list confirmation with client",
    ],
  },
  {
    code: "03",
    title: "Aerial Capture",
    duration: "1–3 hours",
    deliverable: "Raw footage",
    desc: "On shoot day we fly with precision — capturing every angle, altitude, and motion needed to tell your property or brand story from above.",
    activities: [
      "Safety briefing and pre-flight checklist",
      "Multiple altitude and angle passes",
      "Photo and video captured in 4K resolution",
      "Real-time review of key shots on-site",
    ],
  },
  {
    code: "04",
    title: "Professional Editing",
    duration: "2–3 days",
    deliverable: "Edited files",
    desc: "Every frame is carefully color-graded, stabilized, and polished. Music and branding can be added to videos per your request.",
    activities: [
      "Color grading and exposure correction",
      "Video stabilization and smooth transitions",
      "Music licensing and sync (video packages)",
      "Branding intro/outro on request",
    ],
  },
  {
    code: "05",
    title: "Delivery",
    duration: "Same day as edit",
    deliverable: "Final download link",
    desc: "Receive your polished photos and videos via a private download link in web-ready and high-resolution formats — ready to publish immediately.",
    activities: [
      "Web-optimized and full-resolution files",
      "Multiple format delivery (JPEG, MP4, etc.)",
      "Private download link delivered by email",
      "Revision request window of 3 business days",
    ],
  },
];

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We are based in El Paso, Texas and serve the greater El Paso metro area, the Lower Rio Grande Valley, and surrounding West Texas regions. Travel fees may apply for locations beyond 30 miles.",
  },
  {
    q: "What weather conditions do you fly in?",
    a: "We only fly in safe conditions — no rain, heavy winds, or lightning. If weather cancels a scheduled shoot, we will reschedule at no extra charge.",
  },
  {
    q: "How do I receive my photos and videos?",
    a: "All files are delivered via a private download link sent to your email. You will receive both web-optimized and full-resolution versions.",
  },
  {
    q: "Can I request specific shots or angles?",
    a: "Absolutely. We review your shot list before every flight so we can capture exactly what you need. The more detail you give us, the better the result.",
  },
];

export default function ProcessPage() {
  const [activePhase, setActivePhase] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActivePhase((i) => (i + 1) % phases.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="Our Process | How a Drone Photo & Video Shoot Works"
        description="See how a Drone Ops 4U shoot works — consultation, pre-flight planning, aerial capture, professional editing and fast 48-hour delivery."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="How we work"
          title={
            <>
              From booking to delivery —
              <br />
              <span className="text-crest-lime">smooth every step.</span>
            </>
          }
          description="We have designed our process so you always know what is happening, when to expect results, and exactly what you are getting. No guesswork, no surprises."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Process" },
          ]}
          meta={[
            { label: "Steps to delivery", value: "5" },
            { label: "Avg delivery time", value: "48 hr" },
            { label: "Shoot duration", value: "1–3 hr" },
            { label: "Revision window", value: "3 days" },
          ]}
        />

        <section className="bg-crest-cream py-16 md:py-24">
          <div className="px-6 md:px-12">
            <div
              className="space-y-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {phases.map((p, idx) => {
                const isActive = idx === activePhase;
                return (
                  <FadeUp key={p.code} y={30}>
                    <motion.div
                      onMouseEnter={() => setActivePhase(idx)}
                      animate={{
                        borderColor: isActive
                          ? "rgb(0, 82, 255)"
                          : "rgba(0,0,0,0.05)",
                        backgroundColor: "rgb(255,255,255)",
                        boxShadow: isActive
                          ? "0 0 0 4px rgba(0, 82, 255, 0.12)"
                          : "0 0 0 0px rgba(0,0,0,0)",
                      }}
                      transition={{ duration: 0.4 }}
                      className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-xl border p-6 md:p-10"
                    >
                      <div className="lg:col-span-3 flex items-start gap-4 lg:flex-col lg:gap-5">
                        <motion.div
                          animate={{
                            color: isActive
                              ? "rgb(0, 82, 255)"
                              : "rgba(45,55,55,0.2)",
                          }}
                          transition={{ duration: 0.3 }}
                          className="font-display text-5xl sm:text-7xl md:text-8xl leading-none shrink-0"
                        >
                          {p.code}
                        </motion.div>
                        <div>
                          <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                            Step {idx + 1}
                          </div>
                          <h3 className="font-display text-xl md:text-2xl text-crest-deep mt-1">
                            {p.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-2 text-xs text-crest-deep/70">
                            <span className="w-2 h-2 rounded-full bg-crest-lime" />
                            <span className="font-semibold whitespace-nowrap">
                              {p.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="lg:col-span-9 lg:border-l lg:border-black/5 lg:pl-10">
                        <p className="text-crest-deep/80 text-base md:text-lg leading-relaxed">
                          {p.desc}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                          {p.activities.map((a) => (
                            <div
                              key={a}
                              className="flex items-start gap-3 text-sm text-crest-deep/80"
                            >
                              <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-cream text-crest-deep shrink-0 mt-0.5 border border-black/5">
                                <i className="ri-check-line text-xs"></i>
                              </span>
                              {a}
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-3 text-xs text-crest-deep">
                          <i className="ri-file-text-line text-crest-bg"></i>
                          <span className="uppercase tracking-wider text-crest-deep/55">
                            Deliverable
                          </span>
                          <span className="font-semibold">{p.deliverable}</span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-transparent">
                        <motion.div
                          key={`pp-${idx}-${activePhase}-${paused}`}
                          initial={{ width: "0%" }}
                          animate={{
                            width: isActive && !paused ? "100%" : "0%",
                          }}
                          transition={{
                            duration: isActive && !paused ? 4 : 0.3,
                            ease: "linear",
                          }}
                          className="h-full bg-crest-lime"
                        />
                      </div>
                    </motion.div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-crest-cream py-20 md:py-24">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <FadeUp className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Questions
                </span>
                <h2 className="font-display text-4xl text-crest-deep leading-tight mt-5">
                  Common questions we hear before booking.
                </h2>
              </FadeUp>
              <Stagger className="lg:col-span-8 space-y-4" stagger={0.08}>
                {faqs.map((f) => (
                  <StaggerItem key={f.q}>
                    <details className="group bg-white rounded-lg border border-black/5 px-6 py-5 cursor-pointer">
                      <summary className="flex items-center justify-between gap-4 list-none cursor-pointer">
                        <h4 className="font-display text-lg text-crest-deep">
                          {f.q}
                        </h4>
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-crest-cream text-crest-deep group-open:bg-crest-deep group-open:text-crest-lime transition-colors">
                          <i className="ri-add-line group-open:hidden"></i>
                          <i className="ri-subtract-line hidden group-open:inline"></i>
                        </span>
                      </summary>
                      <p className="text-crest-deep/70 mt-4 leading-relaxed text-sm">
                        {f.a}
                      </p>
                    </details>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-3xl md:text-4xl text-crest-deep">
                  Ready to get started?
                </h3>
                <p className="text-crest-deep/70 mt-3 max-w-2xl">
                  Tell us about your property or project and we will get back to
                  you within one business day with a custom quote and
                  availability.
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
        </section>
      </main>
      <Footer />
    </div>
  );
}