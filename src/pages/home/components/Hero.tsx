import { SlideUpLine, FadeUp } from "@/pages/_shared/anim";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden h-screen min-h-[760px] flex flex-col"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp"
      >
        <source
          src="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/91c62cf4-84f1-4ff5-9cc9-185c89466de6_droneops4u_1785166130_3950581524835098300_15753158350.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-5 md:px-12 pt-24 md:pt-28 pb-6 w-full">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-white/55 text-[11px] md:text-xs tracking-[0.22em] uppercase font-mono mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-crest-lime animate-pulse shrink-0"></span>
            <span>Drone Ops 4U — El Paso, TX</span>
            <span className="hidden sm:inline text-white/30">·</span>
            <span className="hidden sm:inline">Aerial Photography & Videography</span>
          </div>

          <h1
            className="font-display text-white text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[88px] leading-[0.95] tracking-tight font-medium"
            style={{ textShadow: "0 0 40px rgba(0,0,0,0.55)" }}
          >
            <SlideUpLine as="div" delay={0.1}>Aerial perspectives</SlideUpLine>
            <SlideUpLine as="div" delay={0.25}>that make</SlideUpLine>
            <SlideUpLine as="div" delay={0.4}>
              <span className="text-crest-lime">properties sell.</span>
            </SlideUpLine>
          </h1>

          <FadeUp delay={0.55} className="mt-6 max-w-xl">
            <p className="text-white/75 text-sm md:text-base lg:text-lg leading-relaxed">
              Professional drone photography and videography for real estate,
              social media, and commercial properties across El Paso and
              surrounding areas.
            </p>
          </FadeUp>

          <FadeUp delay={0.7} className="mt-6 flex flex-wrap items-center gap-3 pointer-events-auto">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-crest-lime text-white hover:bg-crest-limeSoft hover:text-crest-deep transition-colors px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
            >
              Book a Shoot
              <i className="ri-arrow-right-up-line"></i>
            </a>
            <a
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 transition-colors px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
            >
              View Portfolio
              <i className="ri-arrow-right-up-line"></i>
            </a>
          </FadeUp>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-sm overflow-hidden shrink-0">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-6 px-6 shrink-0">
              <span className="text-white text-sm md:text-base font-display">
                Professional aerial photography for real estate and social media
              </span>
              <span className="w-6 h-6 flex items-center justify-center text-crest-lime">
                <i className="ri-flight-takeoff-line text-lg"></i>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}