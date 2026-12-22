import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "@/pages/blog/components/BlogSeo";

const TITLE = "Drone Shoot Deliverables: What You Get and What to Ask";
const DESCRIPTION =
  "What a professional drone shoot should deliver in El Paso — photo and video formats, edited vs. original files, usage rights, turnaround and what to confirm before booking.";
const H1 = "Drone Shoot Deliverables: What You Get and What to Ask";
const PUBLISHED = "2026-12-17";
const FEATURED_IMAGE =
  "https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/833e5541-02ae-49a3-a2fa-caa9a2108536_compressed_droneops4u_1786501711_3961784629266225348_15753158350.webp";

const faqs = [
  {
    q: "Can I get the original, unedited files?",
    a: "It is worth asking before you book rather than after, because the answer varies by operator. Raw aerial footage is huge, needs specific players and codecs to open, and looks flat and ungraded next to the delivered version — which is why many operators hand over edited files only. If you have an in-house editor who wants to cut the footage themselves, say so at booking so the conversation happens before the flight instead of after it.",
  },
  {
    q: "How many photos should a listing shoot actually produce?",
    a: "Enough to tell the story of the property, not a fixed number. A single residential listing usually resolves into a tight set of hero frames plus supporting angles; a commercial site with several buildings and parking fields needs more because there is more to document. Counts track the shot list you agreed, not the length of the flight — which is why a clear brief at booking matters more than a high frame count.",
  },
  {
    q: "What happens if I need a different crop later?",
    a: "Come back to the master download link. Reformatting from the delivered master is quick — a 16:9 hero reframed to 9:16 for Reels, or a square cut for a feed post — but it is only easy while the original files are still available. Download the full set when it arrives and keep it somewhere you can find six months later when a broker asks for a different version.",
  },
  {
    q: "Are the files mine to use however I want?",
    a: "That depends entirely on what was agreed, which is why usage should be written down. A typical arrangement covers the property, the client and the intended use — a listing, a website, a social campaign — and may or may not extend to resale, third-party licensing or long-term use by a new owner. Ask for the terms in writing, and if you need something beyond the standard scope, raise it before the shoot. This is general guidance, not legal advice.",
  },
];

export default function BlogPost() {
  const formattedDate = new Date(PUBLISHED).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const jsonLd = useMemo(() => {
    const url =
      typeof window !== "undefined"
        ? window.location.href.split("#")[0]
        : "/blog/drone-shoot-deliverables-el-paso";

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: H1,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      author: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
      },
      publisher: {
        "@type": "Organization",
        name: "Drone Ops 4U LLC",
        url: "https://droneops4ullc.com",
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      url,
    };

    const faqPage = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    return [blogPosting, faqPage];
  }, []);

  return (
    <div className="min-w-0 bg-crest-cream">
      <BlogSeo title={TITLE} description={DESCRIPTION} jsonLd={jsonLd} />
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-crest-deep pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, #0052FF 0%, transparent 70%)",
            }}
          />
          <div className="relative px-6 md:px-12">
            <FadeUp>
              <nav className="flex items-center gap-2 text-xs md:text-sm text-white/55 mb-8 flex-wrap">
                <Link to="/" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Home
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <Link to="/blog" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Blog
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <span className="text-white whitespace-nowrap">Deliverables</span>
              </nav>
            </FadeUp>

            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="bg-crest-lime text-white font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Deliverables
                  </span>
                  <span className="text-white/60">{formattedDate}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-white/60">7 min read</span>
                </div>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-6">
                  {H1}
                </h1>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="flex items-center gap-3 mt-7 pt-6 border-t border-white/10">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-crest-lime text-white">
                    <i className="ri-flight-takeoff-line text-lg"></i>
                  </span>
                  <div className="text-sm">
                    <div className="text-white font-semibold">Drone Ops 4U LLC</div>
                    <div className="text-white/60">
                      Aerial Photography &amp; Videography · El Paso, Texas
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Featured image banner */}
        <section className="px-6 md:px-12 -mt-10 relative z-10">
          <div className="max-w-5xl mx-auto">
            <FadeUp>
              <div
                className="w-full h-[260px] md:h-[440px] rounded-xl overflow-hidden border border-black/5 bg-cover bg-center"
                style={{ backgroundImage: `url(${FEATURED_IMAGE})` }}
                role="img"
                aria-label="Aerial drone view over an El Paso neighbourhood showing rooftops, driveways, yards and the surrounding streets and desert landscape"
              />
            </FadeUp>
          </div>
        </section>

        {/* Article body */}
        <section className="py-14 md:py-20">
          <div className="px-6 md:px-12">
            <article className="max-w-3xl mx-auto">
              <FadeUp>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  For drone photography deliverables in El Paso, a professional
                  shoot should hand you edited, high-resolution stills and 4K
                  video in the formats you actually need — full-frame horizontal
                  for the listing and web, vertical for Reels and TikTok where
                  relevant — delivered through a private download link, with the
                  usage rights and the turnaround confirmed in writing before the
                  aircraft leaves the ground. Everything below that is a variable,
                  and the variables are where a thin package hides.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  The Two Core Deliverables: Stills and Video
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Almost every aerial shoot produces one or both. What matters is
                  understanding what the labels actually mean once the files are
                  on your machine.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  High-resolution stills
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  &quot;High-resolution&quot; is one of the most overused phrases
                  in this business, so treat it as a question rather than an
                  assurance. In practice what you want to know is whether a still
                  holds up when someone opens it full-screen on a large display or
                  prints it into a brochure — and that means judging it at 100%
                  rather than by how impressive the thumbnail looks on a phone.
                  Aerial stills are usually the workhorses of a listing: the front
                  elevation and lot, the surrounding context, the yard or amenity
                  space. They are also the format that survives compression best
                  when a portal re-encodes your upload.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  4K Ultra HD video
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  4K describes frame dimensions, not quality. A 4K clip can still
                  be soft, shaky or badly exposed — which is why stabilization and
                  colour grading are part of what you are paying for, not extras.
                  In practical terms, 4K gives you room to crop and reframe in
                  post without the result falling apart, and it keeps footage
                  looking sharp on a TV or a large monitor in a presentation.
                  For a listing page or a social feed where most people watch on a
                  phone, the craft in the clip matters far more than the pixel
                  count on the label.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Edited Files vs. Raw Originals
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  This is the single most misunderstood part of a delivery, and
                  it is worth settling at booking.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Edited files are the finished product: colour-graded,
                  stabilized, corrected for exposure and clarity, and cropped to
                  the aspect ratios you asked for. They are ready to upload the
                  moment they arrive. Raw footage and unedited stills are the
                  source material — flat, ungraded, huge, and often requiring
                  specific codecs or a proper editing suite to open at all.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  There is a real argument for each. If you have an in-house editor
                  or a brand team that wants to grade to a house look, raw
                  material gives them latitude that a finished grade has already
                  spent. If you do not, raw files are mostly a large folder you
                  will never open. The mistake is assuming originals are included
                  by default — ask what is in the handover, and if you need
                  originals for a specific reason, say why, because it changes
                  how the shoot is planned and stored.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Formats, Crops and What &quot;Web-Ready&quot; Means
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A complete delivery is usually formatted for more than one
                  destination, because the same frame gets used in several places.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Horizontal, vertical and square
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  16:9 horizontal is the workhorse — listing galleries, website
                  headers, YouTube, presentations. Vertical 9:16 is what Reels,
                  TikTok and Stories want, and it cannot simply be cropped out of
                  a wide frame without losing the subject, so it is best planned
                  as its own set of shots. Square 1:1 still has a place in feed
                  posts and some ad placements. If your marketing happens mostly
                  on social, say so up front: capturing vertical alongside
                  horizontal in one flight is straightforward when it is planned,
                  and painful when it is remembered afterwards.
                </p>

                <h3 className="font-display text-xl text-crest-deep mt-6 mb-3">
                  Web-ready versus print-ready
                </h3>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  These are two different files doing two different jobs, and a
                  good handover includes both. Web-ready files are sized and
                  compressed so a listing page loads quickly on a phone — an
                  uncompressed aerial still can be heavy enough to slow a page in
                  a way that costs you enquiries. Print-ready files hold the full
                  resolution and colour information so a brochure, a mailer or an
                  offering memorandum reproduces cleanly. Using a print file on a
                  web page wastes bandwidth; using a web file in print shows up
                  immediately as mush.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  How Many Images or Clips to Expect
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Deliverable counts do not scale with flight time — they scale
                  with the shot list and how much there is to show. A single
                  residential listing resolves into a compact set: a hero front
                  elevation, the lot with its boundaries readable, the neighbourhood
                  context, and the outdoor spaces. A commercial site with several
                  buildings, parking fields and site access needs more frames
                  because the buyer is evaluating function as well as appearance.
                  Land and ranch parcels run long in a different way, because
                  terrain, access and water read across a wide area and one
                  altitude rarely covers it.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  So the useful question is not &quot;how many photos do I get&quot;
                  but &quot;which frames will I actually use, and in what order&quot;.
                  If an operator cannot describe that before the shoot, the count
                  is guesswork. Our current capabilities and the formats we
                  deliver are set out on the{" "}
                  <Link
                    to="/services"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    drone services page
                  </Link>
                  .
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Delivery Method, Timeline and Revisions
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A private download link is the standard handover, and it is a
                  better one than an email attachment or a message thread full of
                  images. Everything arrives in one place, organised, at full
                  quality, and you can pass the link to a broker, a designer or a
                  web developer without losing resolution along the way.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Our own timeline is straightforward: after a one to two hour
                  flight, editing runs two to three days, and delivery lands the
                  same day the edit is finished. If you are working to a listing
                  date or a campaign launch, work backwards from that date —{" "}
                  <Link
                    to="/blog/drone-photography-cost-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    our El Paso drone photography cost guide
                  </Link>{" "}
                  covers how scope affects the quote, and{" "}
                  <Link
                    to="/blog/faa-part-107-licensed-drone-pilot-el-paso"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    what a Part 107 certified pilot brings to the job
                  </Link>{" "}
                  explains why pre-flight planning sits inside the timeline rather
                  than outside it.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  On revisions, be specific about what you want changed. A
                  different crop, a warmer grade or a swap of the hero frame is a
                  quick adjustment. Asking to reframe a shot that was never
                  captured is a reflight, not a revision — which is exactly why
                  the shot list matters more than the number of files.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Usage Rights, in Plain Language
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  Usage terms decide what you are allowed to do with the files,
                  and they should be in writing before the shoot — not inferred
                  from an invoice.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  What a standard arrangement usually covers is the property, the
                  client and the intended destination: the listing, your website,
                  your social channels, a printed brochure. What it may not cover
                  is resale or licensing to a third party, use by a new owner after
                  the sale, indefinite use across unrelated campaigns, or
                  sublicensing to a developer or agency. None of those are
                  unreasonable requests — they are simply different scopes, and
                  pricing them honestly is easier than discovering the limit six
                  months later when a buyer asks for the photos.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  Two related points worth knowing. Operators typically keep the
                  right to show the work in their own portfolio unless you agree
                  otherwise, which matters if a property is sensitive or
                  off-market. And none of this is legal advice — if a usage
                  question carries real commercial risk, have a lawyer read the
                  terms rather than relying on a summary.
                </p>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  Questions to Ask Before Booking
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  These six answers tell you more about a package than any
                  brochure.
                </p>
                <Stagger className="mt-6 space-y-3" stagger={0.05}>
                  {[
                    "What exactly is in the handover — stills, video, both, and how many of each?",
                    "Which aspect ratios are included, and is vertical captured separately or cropped from horizontal?",
                    "Are the files edited, and are originals available if I need them?",
                    "Are web-ready and print-ready versions both provided, or only one?",
                    "What is the delivery date, and what would move it?",
                    "What are the usage terms, in writing, and does the operator keep portfolio rights?",
                  ].map((q) => (
                    <StaggerItem
                      key={q}
                      className="flex items-start gap-3 bg-white border border-black/5 rounded-lg p-4"
                    >
                      <span className="w-6 h-6 shrink-0 flex items-center justify-center rounded-full bg-crest-lime/15 text-crest-bg text-xs font-semibold mt-0.5">
                        <i className="ri-check-line"></i>
                      </span>
                      <p className="text-crest-deep/80 text-base leading-relaxed">{q}</p>
                    </StaggerItem>
                  ))}
                </Stagger>
              </FadeUp>

              <FadeUp>
                <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12 mb-4">
                  What Separates a Complete Package from a Thin One
                </h2>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed">
                  A thin package is easy to spot once you know the pattern: a
                  handful of wide overhead frames, one horizontal clip, web-sized
                  files only, no written usage terms, and a turnaround described as
                  &quot;soon&quot;. It often looks fine in a preview grid and then
                  falls apart the moment you need a vertical cut, a print version
                  or a second use.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  A complete one is planned rather than assembled. The shot list is
                  agreed against how the assets will be used; the frames are
                  captured at altitudes that keep the site readable instead of
                  merely high; both aspect ratios and both file types come back;
                  grading and stabilization are part of the price rather than an
                  upsell; delivery is a single organised link; and the terms are on
                  paper. That is the difference between a set of nice pictures and
                  a set of assets you can actually run a listing or a campaign on.
                </p>
                <p className="text-crest-deep/75 text-base md:text-lg leading-relaxed mt-4">
                  If you want to see what our finished sets look like, browse the{" "}
                  <Link
                    to="/projects"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    El Paso aerial portfolio
                  </Link>
                  . When you are ready to plan a shoot, send the address, what the
                  footage is for and your deadline — we will come back with
                  availability, the deliverables and a quote, usually within one
                  business day. You can reach us at{" "}
                  <a
                    href="mailto:hello@droneops4u.com"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    hello@droneops4u.com
                  </a>{" "}
                  or{" "}
                  <Link
                    to="/contact"
                    className="text-crest-bg font-semibold underline underline-offset-4 hover:text-crest-deep cursor-pointer"
                  >
                    request a quote here
                  </Link>
                  .
                </p>
              </FadeUp>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <div className="px-6 md:px-12">
            <div className="max-w-3xl mx-auto">
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> FAQ
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  The handover questions.
                </h2>
              </FadeUp>
              <Stagger className="mt-8 space-y-4" stagger={0.08}>
                {faqs.map((f) => (
                  <StaggerItem
                    key={f.q}
                    className="bg-crest-cream border border-black/5 rounded-lg p-6"
                  >
                    <h3 className="font-display text-lg text-crest-deep">{f.q}</h3>
                    <p className="text-crest-deep/70 text-base leading-relaxed mt-2">
                      {f.a}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-lime py-16 md:py-20">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                  Know what you are getting before you book.
                </h3>
                <p className="text-white/85 mt-2 max-w-2xl">
                  Aerial photography and 4K video across El Paso and West Texas —
                  planned, shot and delivered.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg hover:text-white transition-colors"
              >
                Book a shoot
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </FadeUp>
        </section>

        <section className="bg-crest-cream py-12 md:py-14">
          <div className="px-6 md:px-12">
            <FadeUp>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-crest-deep text-sm font-semibold hover:text-crest-bg cursor-pointer whitespace-nowrap"
              >
                <i className="ri-arrow-left-line"></i>
                Back to all articles
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}