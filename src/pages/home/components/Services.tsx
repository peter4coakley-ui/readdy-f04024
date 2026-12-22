import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const services = [
  {
    code: "01",
    title: "Real Estate Photography",
    desc: "Stunning aerial stills that showcase property scale, surroundings, and unique selling points from above.",
    tags: ["Listings", "Residential", "Commercial"],
  },
  {
    code: "02",
    title: "Real Estate Videography",
    desc: "Cinematic aerial tours and fly-through videos that give buyers a true sense of place before they visit.",
    tags: ["4K Video", "Property Tours", "Cinematic"],
  },
  {
    code: "03",
    title: "Social Media Content",
    desc: "Eye-catching vertical and horizontal drone clips formatted for Instagram, TikTok, Facebook, and YouTube.",
    tags: ["Short Form", "Reels", "Engagement"],
  },
  {
    code: "04",
    title: "Commercial Marketing",
    desc: "Professional aerial imagery for businesses, developments, golf courses, and hospitality properties.",
    tags: ["Business", "Development", "Hospitality"],
  },
  {
    code: "05",
    title: "Construction Progress",
    desc: "Document your build from groundbreaking to completion with regular aerial documentation and time-lapse potential.",
    tags: ["Documentation", "Progress", "Time-Lapse"],
  },
  {
    code: "06",
    title: "Event Aerial Coverage",
    desc: "Capture outdoor events, festivals, and gatherings from breathtaking angles that ground cameras miss entirely.",
    tags: ["Events", "Festivals", "Coverage"],
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % services.length);
    }, 4000);
    return () => clearInterval(id);
  }, [hovered]);

  return (
    <section id="services" className="bg-crest-deep py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> What we do
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Six ways to see</SlideUpLine>
              <SlideUpLine as="div" delay={0.12} className="text-crest-lime">
                your world from above.
              </SlideUpLine>
            </h2>
          </div>
        </div>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          stagger={0.08}
        >
          {services.map((s, i) => {
            const isActive = i === activeIdx;
            return (
              <StaggerItem key={s.code}>
                <motion.div
                  onMouseEnter={() => {
                    setHovered(true);
                    setActiveIdx(i);
                  }}
                  onMouseLeave={() => setHovered(false)}
                  animate={{
                    backgroundColor: isActive
                      ? "rgb(0, 82, 255)"
                      : "rgba(28, 36, 36, 0.3)",
                    borderColor: isActive
                      ? "rgb(0, 82, 255)"
                      : "rgba(255,255,255,0.1)",
                  }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group border rounded-lg p-7 cursor-pointer h-full"
                >
                  <div className="flex items-start justify-between">
                    <motion.span
                      animate={{
                        color: isActive
                          ? "rgb(255, 255, 255)"
                          : "rgb(0, 82, 255)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="font-display text-xs font-semibold tracking-widest"
                    >
                      {s.code}
                    </motion.span>
                    <motion.span
                      animate={{
                        borderColor: isActive
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(255,255,255,0.2)",
                        color: isActive
                          ? "rgb(255, 255, 255)"
                          : "rgb(255,255,255)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-9 h-9 flex items-center justify-center rounded-full border"
                    >
                      <i className="ri-arrow-right-up-line text-lg"></i>
                    </motion.span>
                  </div>
                  <motion.h3
                    animate={{
                      color: isActive
                        ? "rgb(255, 255, 255)"
                        : "rgb(255, 255, 255)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-2xl md:text-[26px] mt-12 leading-tight"
                  >
                    {s.title}
                  </motion.h3>
                  <motion.p
                    animate={{
                      color: isActive
                        ? "rgba(255,255,255,0.9)"
                        : "rgba(255,255,255,0.7)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-sm mt-3 leading-relaxed"
                  >
                    {s.desc}
                  </motion.p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {s.tags.map((t) => (
                      <motion.span
                        key={t}
                        animate={{
                          borderColor: isActive
                            ? "rgba(255,255,255,0.3)"
                            : "rgba(255,255,255,0.15)",
                          color: isActive
                            ? "rgba(255,255,255,0.9)"
                            : "rgba(255,255,255,0.8)",
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-xs px-3 py-1 rounded-full border whitespace-nowrap"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-5 h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      key={`${isActive}-${activeIdx}-${hovered}`}
                      initial={{ width: "0%" }}
                      animate={{ width: isActive && !hovered ? "100%" : "0%" }}
                      transition={{
                        duration: isActive && !hovered ? 4 : 0.3,
                        ease: "linear",
                      }}
                      className="h-full bg-white/40"
                    />
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeUp className="mt-10 flex justify-center">
          <Link
            to="/blog/aerial-drone-video-cost-el-paso-tx"
            className="inline-flex items-center gap-2 text-white/80 hover:text-crest-lime text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors"
          >
            <i className="ri-file-text-line"></i>
            Read our 2026 aerial video pricing guide
            <i className="ri-arrow-right-up-line"></i>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}