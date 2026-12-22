import { SlideUpLine, FadeUp, Stagger, StaggerItem, ScaleIn } from "@/pages/_shared/anim";

const highlights = [
  {
    icon: "ri-vidicon-line",
    title: "4K Ultra HD Video",
    desc: "Crystal clear aerial footage captured in stunning 4K resolution — perfect for listings, social media, and marketing campaigns.",
  },
  {
    icon: "ri-camera-line",
    title: "High-Resolution Photos",
    desc: "Crisp, professional still photography from unique aerial angles that ground-level cameras simply cannot achieve.",
  },
  {
    icon: "ri-time-line",
    title: "Fast Turnaround",
    desc: "Quick editing and delivery so your listings go live faster and your social content stays fresh and consistent.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-crest-cream py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> About us
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">Elevating property</SlideUpLine>
              <SlideUpLine as="div" delay={0.1}>
                <span className="text-crest-bg">marketing</span> from
              </SlideUpLine>
              <SlideUpLine as="div" delay={0.2}>the sky above.</SlideUpLine>
            </h2>

            <ScaleIn className="mt-8 rounded-lg overflow-hidden" delay={0.2}>
              <img
                src="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp"
                alt="Aerial view of suburban neighborhood in El Paso"
                className="w-full h-72 md:h-80 object-cover object-center"
              />
            </ScaleIn>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <FadeUp delay={0.1}>
              <p className="text-crest-deep/80 text-lg md:text-xl leading-relaxed">
                Drone Ops 4U LLC is an El Paso-based aerial photography and
                videography company built to help real estate professionals,
                business owners, and content creators stand out with
                breathtaking drone footage.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-crest-deep/70 text-base md:text-lg leading-relaxed mt-5">
                We specialize in capturing properties, landscapes, and commercial
                spaces from perspectives that turn heads and drive engagement.
                Every flight is planned, every shot is intentional, and every
                deliverable is polished for maximum impact.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10" stagger={0.1}>
              {highlights.map((h) => (
                <StaggerItem
                  key={h.title}
                  className="bg-white rounded-lg p-5 border border-black/5 hover:border-crest-lime/60 transition-colors"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-white">
                    <i className={`${h.icon} text-lg`}></i>
                  </span>
                  <h3 className="font-display text-lg text-crest-deep mt-4">
                    {h.title}
                  </h3>
                  <p className="text-sm text-crest-deep/70 mt-2 leading-relaxed">
                    {h.desc}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="/projects"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime hover:bg-crest-bg transition-colors px-6 py-3 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                See our work
                <i className="ri-arrow-right-up-line"></i>
              </a>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[
                    "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp",
                    "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp",
                    "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp",
                  ].map((url, idx) => (
                    <div
                      key={url}
                      className="w-9 h-9 rounded-full border-2 border-crest-cream bg-cover bg-center"
                      style={{ backgroundImage: `url(${url})` }}
                    />
                  ))}
                </div>
                <div className="text-sm text-crest-deep">
                  <div className="font-semibold">El Paso Local</div>
                  <div className="text-crest-deep/60 text-xs">
                    Serving West Texas & beyond
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}