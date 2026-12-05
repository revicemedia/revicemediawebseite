import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import SubPageHeader from "@/components/SubPageHeader/SubPageHeader";
import Reveal from "@/components/Effects/Reveal";
import BlogCard from "@/components/Blog/BlogCard";
import CTA from "@/components/ui/CTA";
import { posts } from "@/components/data/blog";

export const metadata = {
  title: "Blog – Wissen & Einblicke von Revice Media",
  alternates: { canonical: "/blog" },
  description:
    "Tipps und Einblicke rund um Webseiten, Apps, Social Media, Fotografie und Video – von Revice Media, deiner Werbeagentur aus Montabaur.",
};

export default function BlogPage() {
  return (
    <main>
      <Navigation />
      <SubPageHeader
        eyebrow="Blog"
        headline="Wissen & Einblicke."
        breadcrumb={[{ name: "Blog" }]}
        text="Tipps, Hintergründe und Gedanken aus unserem Alltag – rund um Web, App, Social Media, Foto und Video."
      />
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {posts.map((post) => (
            <Reveal key={post.slug} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </section>
      <CTA tight title="Du willst mehr aus deinem Auftritt machen?" />
      <Footer />
    </main>
  );
}
