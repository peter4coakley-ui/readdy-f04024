import { useState, type FormEvent } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import Seo from "@/pages/_shared/Seo";

const inquiryTypes = [
  { value: "real-estate-photo", label: "Real Estate Photography" },
  { value: "real-estate-video", label: "Real Estate Videography" },
  { value: "social-media", label: "Social Media Content" },
  { value: "commercial", label: "Commercial Marketing" },
  { value: "construction", label: "Construction Progress" },
  { value: "general", label: "General Question" },
];

const services = [
  "Real Estate Photography",
  "Real Estate Videography",
  "Social Media Content",
  "Commercial Marketing",
  "Construction Progress",
  "Event Coverage",
];

const quickActions = [
  { icon: "ri-instagram-line", title: "Follow Us", value: "@droneops4u", href: "https://www.instagram.com/droneops4u/" },
  { icon: "ri-mail-line", title: "Email Us", value: "hello@droneops4u.com", href: "mailto:hello@droneops4u.com" },
  { icon: "ri-map-pin-line", title: "Based In", value: "El Paso, Texas", href: "#" },
  { icon: "ri-time-line", title: "Response Time", value: "Within 24 hours", href: "#" },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");
  const [charCount, setCharCount] = useState(0);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const honeypot = (data.get("website_alt") as string) || "";
    if (honeypot.trim()) {
      setStatus("success");
      return;
    }

    const message = (data.get("message") as string) || "";
    if (message.length > 500) {
      setError("Please keep your message under 500 characters.");
      return;
    }

    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (key === "website_alt") return;
      if (typeof value === "string") body.append(key, value);
    });

    try {
      setStatus("loading");
      const res = await fetch(
        "https://readdy.ai/api/form/da18000mlpfrg29fpe1g",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        }
      );
      const responseText = await res.text();
      let parsed: { code?: string; meta?: { message?: string; detail?: string } } = {};
      try { parsed = JSON.parse(responseText); } catch { /* ignore */ }
      const serverMsg = parsed?.meta?.message || parsed?.meta?.detail || responseText;
      if (!res.ok || (parsed.code && parsed.code !== "OK")) {
        if (serverMsg.toLowerCase().includes("spam")) {
          setStatus("error");
          setError("Your message was flagged. Please try again with different content.");
        } else {
          setStatus("error");
          setError(serverMsg || "Something went wrong. Please try again.");
        }
        return;
      }
      setStatus("success");
      form.reset();
      setCharCount(0);
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or reach us on Instagram @droneops4u.");
    }
  };

  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="Contact Drone Ops 4U | Get a Free Aerial Quote"
        description="Contact Drone Ops 4U for a free aerial photography or videography quote in El Paso, TX. We respond fast."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Book a shoot"
          title={
            <>
              Let&apos;s get your
              <br />
              <span className="text-crest-lime">project in the air.</span>
            </>
          }
          description="Ready for stunning aerial content? Fill out the form below and we will get back to you with a custom quote and availability within one business day."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Contact" },
          ]}
          accentImage="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0c0b20e5-28d8-4459-ba97-cd0318616bab_compressed_droneops4u_1785624679_3954428497069794777_15753158350.webp"
        />

        <section className="bg-crest-cream pt-12 pb-4">
          <Stagger className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
            {quickActions.map((a) => (
              <StaggerItem key={a.title}>
                <a
                  href={a.href}
                  target={a.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="h-full bg-white border border-black/5 hover:border-crest-lime transition-colors rounded-lg p-5 flex items-start gap-4 cursor-pointer"
                >
                  <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                    <i className={`${a.icon} text-xl`}></i>
                  </span>
                  <div>
                    <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                      {a.title}
                    </div>
                    <div className="font-display text-lg text-crest-deep mt-1">
                      {a.value}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section className="bg-crest-cream py-12 md:py-16" id="contact-form">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <FadeUp className="lg:col-span-8">
                <form
                  id="droneops4u-contact-page"
                  data-readdy-form
                  onSubmit={onSubmit}
                  className="bg-white rounded-xl p-6 md:p-10 border border-black/5"
                >
                  <div className="flex items-center justify-between mb-7">
                    <h2 className="font-display text-2xl md:text-3xl text-crest-deep">
                      Tell us about your project
                    </h2>
                    <span className="hidden md:inline-flex items-center gap-2 text-xs text-crest-deep/60">
                      <span className="w-2 h-2 rounded-full bg-crest-lime animate-pulse" />
                      Avg reply: under 24 hours
                    </span>
                  </div>

                  {status === "success" ? (
                    <div className="flex flex-col items-center text-center py-12">
                      <span className="w-16 h-16 flex items-center justify-center rounded-full bg-crest-lime text-white mb-5">
                        <i className="ri-check-line text-3xl"></i>
                      </span>
                      <h3 className="font-display text-3xl text-crest-deep">
                        Request received!
                      </h3>
                      <p className="text-crest-deep/70 mt-3 max-w-md">
                        We will reach out within one business day with your
                        custom quote and next steps. You can also follow us on
                        Instagram @droneops4u.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-6 inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-6 py-3 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
                      >
                        Send another
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                          Service *
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                          {inquiryTypes.map((t, i) => (
                            <label
                              key={t.value}
                              className="flex items-center gap-2 px-4 py-2.5 bg-crest-cream rounded-md text-sm text-crest-deep cursor-pointer border border-transparent has-[:checked]:border-crest-lime has-[:checked]:bg-crest-lime/10"
                            >
                              <input
                                type="radio"
                                name="inquiry_type"
                                value={t.value}
                                defaultChecked={i === 0}
                                required
                                className="accent-crest-lime"
                              />
                              {t.label}
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Full name *
                          </label>
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="Your name"
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Email *
                          </label>
                          <input
                            required
                            name="email"
                            type="email"
                            placeholder="you@email.com"
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Phone
                          </label>
                          <input
                            name="phone"
                            type="tel"
                            placeholder="+1 555 123 4567"
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Property location
                          </label>
                          <input
                            name="location"
                            type="text"
                            placeholder="El Paso, TX"
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Service needed
                          </label>
                          <select
                            name="service"
                            defaultValue=""
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none appearance-none cursor-pointer"
                          >
                            <option value="">Choose a service…</option>
                            {services.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                            Preferred shoot date
                          </label>
                          <input
                            name="preferred_date"
                            type="date"
                            className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-5">
                        <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                          Project details *
                        </label>
                        <textarea
                          required
                          name="message"
                          maxLength={500}
                          rows={5}
                          onChange={(e) => setCharCount(e.target.value.length)}
                          placeholder="Describe your property, what you need captured, and any deadlines or special requests..."
                          className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40 resize-none"
                        />
                        <div className="text-xs text-crest-deep/50 mt-1 flex justify-between">
                          <span>Max 500 characters.</span>
                          <span>{charCount}/500</span>
                        </div>
                      </div>

                      {/* Honeypot */}
                      <div className="website-alt-field">
                        <input
                          type="text"
                          name="website_alt"
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          readOnly
                        />
                      </div>

                      {error && (
                        <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-3">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="mt-6 w-full md:w-auto inline-flex items-center justify-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-crest-bg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
                      >
                        {status === "loading" ? (
                          <>
                            <i className="ri-loader-4-line animate-spin"></i>
                            Sending…
                          </>
                        ) : (
                          <>
                            Send inquiry
                            <i className="ri-arrow-right-up-line"></i>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </form>
              </FadeUp>

              <Stagger className="lg:col-span-4 space-y-5" stagger={0.1}>
                <StaggerItem className="bg-crest-deep rounded-xl p-6 text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-white">
                      <i className="ri-map-pin-line text-xl"></i>
                    </span>
                    <h3 className="font-display text-xl text-crest-lime">
                      El Paso, Texas
                    </h3>
                  </div>
                  <p className="text-white/75 text-sm leading-relaxed mt-4">
                    Based in El Paso, we serve the greater metropolitan area
                    and surrounding West Texas regions.
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-white/75">
                      <i className="ri-time-line text-crest-lime"></i>
                      Mon – Sat · Available by appointment
                    </div>
                    <a
                      href="mailto:hello@droneops4u.com"
                      className="flex items-center gap-2 text-white/75 hover:text-crest-lime cursor-pointer"
                    >
                      <i className="ri-mail-line text-crest-lime"></i>
                      hello@droneops4u.com
                    </a>
                    <a
                      href="https://www.instagram.com/droneops4u/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white/75 hover:text-crest-lime cursor-pointer"
                    >
                      <i className="ri-instagram-line text-crest-lime"></i>
                      @droneops4u
                    </a>
                  </div>
                </StaggerItem>

                <StaggerItem className="bg-crest-lime rounded-xl p-6 text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                      <i className="ri-flight-takeoff-line text-xl"></i>
                    </span>
                    <h3 className="font-display text-xl">Quick turnaround</h3>
                  </div>
                  <p className="text-white/90 text-sm mt-3 leading-relaxed">
                    Most projects are edited and delivered within 48 hours of
                    the shoot. Rush delivery available on request.
                  </p>
                  <a
                    href="https://www.instagram.com/droneops4u/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-instagram-line"></i>
                    See our work
                  </a>
                </StaggerItem>
              </Stagger>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> Our area
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight mt-5">
                Find us in El Paso.
              </h2>
              <p className="text-crest-deep/70 mt-4">
                Drone Ops 4U is based in El Paso, Texas, serving the Sun City
                and surrounding West Texas regions.
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="rounded-xl overflow-hidden border border-black/5 h-[420px]">
                <iframe
                  title="El Paso, Texas map"
                  src="https://www.google.com/maps?q=El+Paso,+Texas&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}