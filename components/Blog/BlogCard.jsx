import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function BlogCard({ post }) {
  return (
    <a
      href={post.href}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-shadow hover:shadow-2xl hover:shadow-navy/10"
    >
      <div className="overflow-hidden">
        <img
          src={post.imageUrl}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand">
            {post.category}
          </span>
          <time dateTime={post.datetime} className="text-navy/50">
            {post.date}
          </time>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-brand sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-base leading-7 text-navy/60">{post.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-navy">
          Weiterlesen
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}
