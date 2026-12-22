import { Link } from "react-router-dom";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Process", to: "/process" },
      { label: "Portfolio", to: "/projects" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Real Estate Photo", to: "/services" },
      { label: "Real Estate Video", to: "/services" },
      { label: "Social Media", to: "/services" },
      { label: "Commercial Drone Photography", to: "/commercial-drone-photography-el-paso" },
      { label: "Commercial", to: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/blog" },
      { label: "FAQ", to: "/faq" },
      { label: "Portfolio", to: "/projects" },
      { label: "Services", to: "/services" },
      { label: "Process", to: "/process" },
      { label: "Admin Log In", href: "https://app.nocoos.com/signin?redirect=/project" },
    ],
  },
];

const socials = [
  { icon: "ri-instagram-line", href: "https://www.instagram.com/droneops4u/" },
];

export default function Footer() {
  return (
    <footer className="bg-crest-cream pt-20 pb-8 border-t border-black/5">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-10 pb-14">
          <div className="col-span-2 sm:col-span-4 lg:col-span-5">
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <img
                src="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0bc25d3a-0e50-4e94-b563-34188f1d0633_compressed_729739284_18135983203526351_6672395165781622060_n.webp"
                alt="Drone Ops 4U logo"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-crest-deep/70 text-base leading-relaxed mt-5 max-w-md">
              Professional aerial photography and videography for real estate,
              social media, and commercial properties across El Paso and
              surrounding West Texas areas.
            </p>

            <div className="flex items-center gap-2 mt-6">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-crest-deep/15 text-crest-deep hover:bg-crest-deep hover:text-crest-lime transition-colors cursor-pointer"
                >
                  <i className={`${s.icon} text-base`}></i>
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2 col-span-1">
              <h4 className="font-display text-sm font-semibold text-crest-deep uppercase tracking-wider mb-4">
                {c.title}
              </h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {"href" in l ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-crest-deep/70 hover:text-crest-deep text-sm cursor-pointer"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        to={l.to}
                        className="text-crest-deep/70 hover:text-crest-deep text-sm cursor-pointer"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1 col-span-1">
            <h4 className="font-display text-sm font-semibold text-crest-deep uppercase tracking-wider mb-4">
              Area
            </h4>
            <p className="text-crest-deep/70 text-sm leading-relaxed">
              El Paso
              <br />
              West Texas
            </p>
          </div>
        </div>

        <div className="border-t border-crest-deep/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-crest-deep/60 text-xs">
            © {new Date().getFullYear()} Drone Ops 4U LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a
              href="#"
              className="text-crest-deep/60 hover:text-crest-deep cursor-pointer"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-crest-deep/60 hover:text-crest-deep cursor-pointer"
            >
              Terms
            </a>
          </div>
        </div>

        <div className="pt-5 flex items-center justify-center">
          <a
            href="https://nocoos.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-crest-deep/45 hover:text-crest-deep text-xs transition-colors cursor-pointer"
          >
            Built by NOCO OS
          </a>
        </div>
      </div>
    </footer>
  );
}