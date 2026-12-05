import { ArrowRightIcon } from "@heroicons/react/24/outline";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/Effects/Reveal";
import BlogCard from "@/components/Blog/BlogCard";
import { posts } from "@/components/data/blog";

// Startseite: die neuesten drei Beiträge als Vorschau nebeneinander
export default function BlogSectionSmall() {
  return (
    <section id="blog" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Blog" title="Wissen & Einblicke" />
          <a
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand"
          >
            Alle Beiträge
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Reveal key={post.slug} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
