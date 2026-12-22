import { Link } from "react-router-dom";
import type { BlogPost } from "@/mocks/blog";

export default function BlogPostCard({ post }: { post: BlogPost }) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group h-full flex flex-col bg-white border border-black/5 hover:border-crest-lime rounded-lg overflow-hidden transition-colors cursor-pointer"
    >
      <div className="relative h-56 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <span className="absolute top-4 left-4 bg-crest-lime text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
          {post.category}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-crest-deep/55">
          <span>{formattedDate}</span>
          <span className="w-1 h-1 rounded-full bg-crest-deep/30" />
          <span>{post.readTime}</span>
        </div>
        <h2 className="font-display text-xl md:text-2xl text-crest-deep leading-tight mt-3 group-hover:text-crest-bg transition-colors">
          {post.title}
        </h2>
        <p className="text-sm text-crest-deep/70 leading-relaxed mt-3 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="mt-5 pt-4 border-t border-black/5 flex items-center justify-between">
          <span className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
            {post.author}
          </span>
          <span className="w-9 h-9 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime group-hover:rotate-45 transition-transform duration-300">
            <i className="ri-arrow-right-up-line"></i>
          </span>
        </div>
      </div>
    </Link>
  );
}