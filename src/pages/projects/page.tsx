import { useEffect, useState } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const sectors = ["All", "Real Estate", "Commercial", "Landscape"];

const projects = [
  {
    title: "El Paso Sunset Vista",
    sector: "Landscape",
    location: "El Paso, TX",
    year: "2024",
    scope: "Landscape aerial",
    duration: "Golden hour",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp",
    summary:
      "Breathtaking sunset panorama capturing the full scale of the El Paso metropolitan area with the Franklin Mountains in the backdrop.",
  },
  {
    title: "Commercial Aerial Survey",
    sector: "Commercial",
    location: "El Paso, TX",
    year: "2024",
    scope: "Commercial & retail",
    duration: "Full day",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp",
    summary:
      "Overhead survey of commercial intersection showing retail development, traffic patterns, and surrounding land — ideal for property valuation and marketing.",
  },
  {
    title: "Residential Neighborhood Aerial",
    sector: "Real Estate",
    location: "El Paso, TX",
    year: "2024",
    scope: "Residential real estate",
    duration: "Dusk shoot",
    image:
      "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0f678071-310d-4729-9bb4-d057a1e624da_compressed_droneops4u_1786825554_3964501912040408087_15753158350.webp",
    summary:
      "Beautiful residential neighborhood overview showing property layouts, green spaces, and community context — giving buyers a true sense of the area.",
  },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((curr) => {
        const idx = sectors.indexOf(curr);
        return sectors[(idx + 1) % sectors.length];
      });
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.sector === active);

  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="Drone Photography Portfolio | Recent Work in El Paso, TX"
        description="Browse recent Drone Ops 4U projects — real estate aerials, commercial surveys and residential neighborhood work across El Paso, TX."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Portfolio"
          title={
            <>
              Shots from above.
              <br />
              <span className="text-crest-lime">Views that matter.</span>
            </>
          }
          description="A selection of aerial photography and videography from across El Paso — real estate, commercial, and landscape work captured by Drone Ops 4U."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Portfolio" },
          ]}
          accentImage="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp"
        />

        <section className="bg-crest-cream py-14 md:py-20">
          <div className="px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <FadeUp>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight max-w-xl">
                  Browse by category
                </h2>
                <p className="text-crest-deep/65 mt-2 text-sm">
                  {filtered.length} of {projects.length} projects shown.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <div
                  className="flex flex-wrap gap-2 p-1 bg-white rounded-full border border-black/5 self-start md:self-end relative"
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                >
                  {sectors.map((c) => (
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
                          layoutId="proj-page-pill"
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

            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.article
                    key={p.title}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-xl overflow-hidden border border-black/5 hover:border-crest-lime/60 transition-colors group"
                  >
                    <div
                      className={`lg:col-span-5 h-64 lg:h-auto min-h-[300px] ${
                        i % 2 === 1 ? "lg:order-2" : ""
                      } bg-cover bg-center`}
                      style={{ backgroundImage: `url(${p.image})` }}
                    />
                    <div className="lg:col-span-7 p-7 md:p-10 flex flex-col">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-crest-lime text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                          {p.sector}
                        </span>
                        <span className="text-xs text-crest-deep/60 font-medium tracking-wider">
                          {p.year}
                        </span>
                        <span className="text-crest-deep/30">·</span>
                        <span className="text-xs text-crest-deep/60 inline-flex items-center gap-1">
                          <i className="ri-map-pin-line"></i>
                          {p.location}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl text-crest-deep mt-4 leading-tight">
                        {p.title}
                      </h3>
                      <p className="text-crest-deep/75 mt-3 leading-relaxed">
                        {p.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-black/5">
                        <div>
                          <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                            Category
                          </div>
                          <div className="font-display text-lg text-crest-deep mt-1">
                            {p.scope}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                            Conditions
                          </div>
                          <div className="text-sm text-crest-deep mt-1 font-medium">
                            {p.duration}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <div className="bg-crest-deep rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-3xl md:text-4xl text-crest-lime leading-tight">
                    Want shots like these for your property?
                  </h3>
                  <p className="text-white/65 mt-3">
                    Reach out and we will schedule a shoot that works around your
                    timeline and budget.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-crest-lime text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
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