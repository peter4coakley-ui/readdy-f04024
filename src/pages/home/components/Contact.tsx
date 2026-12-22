import { useState, type FormEvent } from "react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const services = [
  "Real Estate Photography",
  "Real Estate Videography",
  "Social Media Content",
  "Commercial Marketing",
  "Construction Progress",
  "Event Coverage",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const message = (data.get("message") as string) || "";
    if (message.length > 500) {
      setError("Please keep your message under 500 characters.");
      return;
    }

    const body = new URLSearchParams();
    data.forEach((value, key) => {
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
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or reach us on Instagram.");
    }
  };

  return (
    <section id="contact" className="bg-crest-deep py-20 md:py-28 relative overflow-hidden">
      <div className="px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> Start a project
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Ready to see</SlideUpLine>
              <SlideUpLine as="div" delay={0.08}>your property</SlideUpLine>
              <SlideUpLine as="div" delay={0.16} className="text-crest-lime">
                from above?
              </SlideUpLine>
            </h2>
            <FadeUp delay={0.25}>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mt-6 max-w-md">
                Tell us about your project and we will get back to you within one
                business day with a custom quote and availability.
              </p>
            </FadeUp>

            <Stagger className="mt-10 space-y-5" stagger={0.08}>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-white shrink-0">
                  <i className="ri-map-pin-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Service Area</div>
                  <div className="text-white/65 text-sm leading-relaxed">
                    El Paso, Texas
                    <br />
                    & surrounding West Texas areas
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-white shrink-0">
                  <i className="ri-mail-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Bookings & Inquiries</div>
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="text-white/65 hover:text-crest-lime text-sm cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>
                </div>
              </StaggerItem>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-white shrink-0">
                  <i className="ri-instagram-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Follow Us</div>
                  <a
                    href="https://www.instagram.com/droneops4u/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/65 hover:text-crest-lime text-sm cursor-pointer"
                  >
                    @droneops4u
                  </a>
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          <FadeUp delay={0.15} className="lg:col-span-7">
            <form
              id="droneops4u-contact"
              data-readdy-form
              onSubmit={onSubmit}
              className="bg-white rounded-lg p-6 md:p-10 border border-white/10"
            >
              {status === "success" ? (
                <div className="flex flex-col items-center text-center py-10">
                  <span className="w-16 h-16 flex items-center justify-center rounded-full bg-crest-lime text-white mb-5">
                    <i className="ri-check-line text-3xl"></i>
                  </span>
                  <h3 className="font-display text-3xl text-crest-deep">
                    Thanks — request received.
                  </h3>
                  <p className="text-crest-deep/70 mt-3 max-w-md">
                    We will reach out within one business day with your custom
                    quote and next steps.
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        Work email *
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="you@company.com"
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
                        Service *
                      </label>
                      <select
                        required
                        name="service"
                        defaultValue=""
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none appearance-none cursor-pointer"
                      >
                        <option value="" disabled>
                          Choose a service…
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        Preferred date
                      </label>
                      <input
                        name="preferred_date"
                        type="date"
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                      Project details *
                    </label>
                    <textarea
                      required
                      name="message"
                      maxLength={500}
                      rows={5}
                      placeholder="Tell us about your property, the shots you need, and any deadlines..."
                      className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40 resize-none"
                    />
                    <div className="text-xs text-crest-deep/50 mt-1">
                      Max 500 characters.
                    </div>
                  </div>

                  {/* Honeypot field */}
                  <div className="website-alt-field">
                    <input
                      type="text"
                      name="website_alt"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      readOnly
                      className="mt-2 w-full bg-crest-cream border border-transparent rounded-md px-4 py-3 text-sm text-crest-deep outline-none"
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
                        Request a quote
                        <i className="ri-arrow-right-up-line"></i>
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}