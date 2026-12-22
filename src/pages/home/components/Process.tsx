import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const steps = [
  {
    code: "01",
    title: "Consultation & Booking",
    desc: "Tell us about your property, timeline, and goals. We will recommend the right package and lock in your flight date.",
    duration: "Same day",
  },
  {
    code: "02",
    title: "Pre-Flight Planning",
    desc: "We scout the location, check airspace, weather, and lighting conditions to ensure a safe and productive flight.",
    duration: "1–2 days",
  },
  {
    code: "03",
    title: "Aerial Capture",
    desc: "On shoot day we fly with precision, capturing the angles, altitude, and motion that best showcase your subject.",
    duration: "1–2 hours",
  },
  {
    code: "04",
    title: "Professional Editing",
    desc: "Every frame is color-graded, stabilized, and polished. Photos are corrected for exposure and clarity.",
    duration: "2–3 days",
  },
  {
    code: "05",
    title: "Delivery",
    desc: "Receive your final photos and videos in web-ready and print-ready formats, delivered via a private download link.",
    duration: "Same day",
  },
];

export default function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % steps.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="process" className="bg-white py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> How we work
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">A smooth process</SlideUpLine>
              <SlideUpLine as="div" delay={0.16}>
                from <span className="text-crest-bg">booking</span> to delivery.
              </SlideUpLine>
            </h2>
          </div>
          <FadeUp delay={0.2} className="lg:col-span-7 lg:pt-6 text-crest-deep/70 text-base md:text-lg leading-relaxed">
            We have streamlined every step so you can focus on what you do best
            — selling properties, growing your brand, or documenting your project —
            while we handle the skies.
          </FadeUp>
        </div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Stagger className="space-y-4" stagger={0.08}>
            {steps.map((s, i) => {
              const isActive = i === activeIdx;
              return (
                <StaggerItem key={s.code}>
                  <motion.div
                    onMouseEnter={() => setActiveIdx(i)}
                    animate={{
                      backgroundColor: isActive
                        ? "rgb(248, 250, 252)"
                        : "rgba(255,255,255,0)",
                      borderColor: isActive
                        ? "rgb(0, 82, 255)"
                        : "rgba(0,0,0,0.05)",
                    }}
                    transition={{ duration: 0.35 }}
                    className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-6 md:py-7 px-4 md:px-6 rounded-lg border cursor-pointer overflow-hidden"
                  >
                    <motion.div
                      animate={{
                        color: isActive
                          ? "rgb(10,10,10)"
                          : "rgba(45,55,55,0.5)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="md:col-span-1 font-display text-3xl md:text-4xl"
                    >
                      {s.code}
                    </motion.div>
                    <div className="md:col-span-3">
                      <h3 className="font-display text-2xl md:text-3xl text-crest-deep">
                        {s.title}
                      </h3>
                    </div>
                    <div className="md:col-span-6 text-crest-deep/70 text-sm md:text-base leading-relaxed">
                      {s.desc}
                    </div>
                    <div className="md:col-span-2 flex items-center md:justify-end gap-2 text-xs md:text-sm font-semibold text-crest-deep">
                      <span className="w-2 h-2 rounded-full bg-crest-lime" />
                      <span className="whitespace-nowrap">{s.duration}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent">
                      <motion.div
                        key={`prog-${i}-${activeIdx}-${paused}`}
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
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}