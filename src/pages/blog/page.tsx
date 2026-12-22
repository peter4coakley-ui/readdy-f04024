import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import BlogSeo from "./components/BlogSeo";
import BlogPostCard from "./components/BlogPostCard";
import { blogPosts } from "@/mocks/blog";

export default function Blog() {
  return (
    <div className="min-w-0 bg-crest-cream">
      <BlogSeo
        title="Blog | Drone Ops 4U | Aerial Photography Insights"
        description="Insights, guides, and industry tips on drone photography, videography, and aerial marketing from Drone Ops 4U in El Paso, Texas."
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Blog"
          title={
            <>
              Insights
              <br />
              <span className="text-crest-lime">from above.</span>
            </>
          }
          description="Guides, tips, and industry insights on aerial photography, real estate marketing, and everything happening above El Paso."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Blog" },
          ]}
        />

        <section className="bg-crest-cream py-16 md:py-24">
          <div className="px-6 md:px-12">
            <FadeUp className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Latest articles
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  Resources for your next shoot.
                </h2>
              </div>
            </FadeUp>

            <Stagger
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              stagger={0.08}
            >
              {blogPosts.map((post) => (
                <StaggerItem key={post.slug} className="h-full">
                  <BlogPostCard post={post} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        <section className="bg-crest-deep py-16 md:py-20">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white">
                  Have a question we haven&apos;t answered yet?
                </h3>
                <p className="text-white/65 mt-2 max-w-2xl">
                  Reach out and we&apos;ll help you figure out the right approach
                  for your project and budget.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-crest-lime text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
              >
                Ask a question
                <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </FadeUp>
        </section>
      </main>
      <Footer />
    </div>
  );
}