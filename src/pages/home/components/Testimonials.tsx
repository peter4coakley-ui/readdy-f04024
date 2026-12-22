import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const advantages = [
  {
    icon: "ri-eye-line",
    title: "Stand Out Online",
    desc: "Listings with aerial photos receive significantly more views and engagement than ground-level photography alone.",
  },
  {
    icon: "ri-home-smile-line",
    title: "Show the Full Picture",
    desc: "Buyers see property boundaries, neighborhood context, and nearby amenities — the full story in one shot.",
  },
  {
    icon: "ri-share-line",
    title: "Boost Social Reach",
    desc: "Aerial content is inherently shareable. Our drone clips are optimized for maximum impact on Instagram, TikTok, and Facebook.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-crest-deep py-20 md:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "url(https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> The aerial advantage
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Why drone</SlideUpLine>
              <SlideUpLine as="div" delay={0.1} className="text-crest-lime">
                content works.
              </SlideUpLine>
            </h2>
            <FadeUp delay={0.2}>
              <p className="text-white/75 text-base md:text-lg leading-relaxed mt-6 max-w-md">
                Aerial photography is not just beautiful — it is strategic.
                Properties marketed with drone footage command more attention,
                more shares, and more serious inquiries.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <Stagger className="space-y-4" stagger={0.1}>
              {advantages.map((a) => (
                <StaggerItem key={a.title}>
                  <div className="bg-white/5 backdrop-blur rounded-lg border border-white/10 p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <span className="w-12 h-12 flex items-center justify-center rounded-md bg-crest-lime text-white shrink-0">
                        <i className={`${a.icon} text-xl`}></i>
                      </span>
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-white">
                          {a.title}
                        </h3>
                        <p className="text-white/70 text-sm md:text-base leading-relaxed mt-2">
                          {a.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}