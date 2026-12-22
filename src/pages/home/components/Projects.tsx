import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const categories = ["All", "Real Estate", "Commercial", "Landscape"];

const projects = [
  {
    title: "El Paso Sunset Vista",
    category: "Landscape",
    location: "El Paso, TX",
    year: "2024",
    size: "lg",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp",
  },
  {
    title: "Commercial Aerial Survey",
    category: "Commercial",
    location: "El Paso, TX",
    year: "2024",
    size: "sm",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp",
  },
  {
    title: "Neighborhood Overview",
    category: "Real Estate",
    location: "El Paso, TX",
    year: "2024",
    size: "sm",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((curr) => {
        const idx = categories.indexOf(curr);
        return categories[(idx + 1) % categories.length];
      });
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="bg-crest-cream py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> Portfolio
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">
                Jobs we&apos;re <em className="not-italic text-crest-bg">proud</em>
              </SlideUpLine>
              <SlideUpLine as="div" delay={0.1}>to capture from above.</SlideUpLine>
            </h2>
          </div>
          <FadeUp delay={0.2}>
            <div
              className="flex flex-wrap gap-2 p-1 bg-white rounded-full border border-black/5 self-start md:self-end relative"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setActive(c);
                    setPaused(true);
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active === c
                      ? "text-white"
                      : "text-crest-deep/70 hover:text-crest-deep"
                  }`}
                >
                  {active === c && (
                    <motion.span
                      layoutId="proj-pill"
                      className="absolute inset-0 bg-crest-deep rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              ))}
            </div>
          </FadeUp>
        </div>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          stagger={0.08}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative rounded-lg overflow-hidden cursor-pointer"
              >
                <div
                  className="w-full h-[360px] md:h-[420px] transition-transform duration-700 group-hover:scale-105 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crest-deep/85 via-crest-deep/10 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-crest-lime text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    {p.category}
                  </span>
                  <span className="bg-white/15 backdrop-blur text-white text-xs px-3 py-1 rounded-full whitespace-nowrap">
                    {p.year}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/80 text-sm mt-1">
                      <i className="ri-map-pin-line"></i>
                      {p.location}
                    </div>
                  </div>
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-crest-lime text-white group-hover:rotate-45 transition-transform duration-300">
                    <i className="ri-arrow-right-up-line text-lg"></i>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          <StaggerItem className="hidden" />
        </Stagger>

        <FadeUp delay={0.1} className="mt-12 flex justify-center">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 border border-crest-deep/30 text-crest-deep hover:bg-crest-deep hover:text-crest-lime hover:border-crest-deep transition-colors px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
          >
            Discuss your shoot
            <i className="ri-arrow-right-up-line"></i>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}