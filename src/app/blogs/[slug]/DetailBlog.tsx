"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Folder,
  Tag,
  User2,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllBlogsThunk, type Blog } from "@/store/redux/slices/blogSlice";
import { AppDispatch, RootState } from "@/store/redux/store";
import { getImageSource } from "@/app/lib/uilts";
import SectionHeading from "@/app/ui/SectionHeading";
import blogData from "../../../data/blogs.json";

export type RelatedBlog = {
  id: number | string;
  title: string;
  slug: string;
  category?: string;
  createdAt?: string;
  excerpt?: string;
  imageUrl?: string;
};

type DetailBlogProps = {
  blog?: any;
  relatedBlogs?: RelatedBlog[];
};

const RELATED_LIMIT = 6;

function toRelatedBlog(blog: Blog, index = 0): RelatedBlog {
  return {
    id: blog.id ?? `blog-${index + 1}`,
    title: blog.title,
    slug: blog.slug,
    category: blog.category || "Uncategorized",
    createdAt: blog.createdAt,
    excerpt: blog.meta_description || blog.meta_title || "",
    imageUrl: blog.imageUrl || getImageSource(blog),
  };
}

function formatCardDate(dateString?: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function RelatedBlogCard({
  item,
  compact = false,
}: {
  item: RelatedBlog;
  compact?: boolean;
}) {
  const excerpt = item.excerpt || blogData.listing.defaultExcerpt;

  return (
    <Link
      href={`/blogs/${item.slug}`}
      className={`card-trust group flex overflow-hidden ${
        compact ? "flex-row" : "h-full flex-col"
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-cream-dark ${
          compact ? "h-24 w-24 sm:h-28 sm:w-28" : "h-44 w-full sm:h-48"
        }`}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes={compact ? "112px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-2 text-center text-xs text-muted">
            Image unavailable
          </div>
        )}
      </div>
      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-3 sm:p-4" : "p-5"}`}>
        <div>
          <span className="text-[0.7rem] font-semibold tracking-wide text-saffron uppercase">
            {item.category || "Uncategorized"}
          </span>
          <h3
            className={`mt-1 font-bold text-ink transition-colors group-hover:text-crimson ${
              compact ? "line-clamp-2 text-sm sm:text-base" : "line-clamp-2 text-lg"
            }`}
          >
            {item.title}
          </h3>
          {!compact ? (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{excerpt}</p>
          ) : null}
        </div>
        <div className={`flex items-center justify-between gap-2 ${compact ? "mt-2" : "mt-4"}`}>
          <p className="text-xs text-muted sm:text-sm">{formatCardDate(item.createdAt)}</p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy sm:text-sm">
            {blogData.detail.related.readMore}
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function DetailsBlog({ blog, relatedBlogs = [] }: DetailBlogProps) {
  const reduceMotion = useReducedMotion();
  const dispatch = useDispatch<AppDispatch>();
  const { blogs, loading } = useSelector((state: RootState) => state.blogs);

  useEffect(() => {
    if (relatedBlogs.length === 0) {
      dispatch(fetchAllBlogsThunk());
    }
  }, [dispatch, relatedBlogs.length]);

  const otherBlogs = useMemo(() => {
    const source =
      relatedBlogs.length > 0
        ? relatedBlogs
        : blogs
            .filter(
              (item) =>
                String(item.slug) !== String(blog?.slug) &&
                String(item.id) !== String(blog?.id)
            )
            .map(toRelatedBlog);

    const sameCategory = source.filter(
      (item) => item.category && blog?.category && item.category === blog.category
    );
    const rest = source.filter(
      (item) => !(item.category && blog?.category && item.category === blog.category)
    );
    return [...sameCategory, ...rest];
  }, [relatedBlogs, blogs, blog?.slug, blog?.id, blog?.category]);

  const { previousBlog, nextBlog } = useMemo(() => {
    const timeline = [...otherBlogs];
    if (blog?.slug) {
      timeline.push({
        id: blog.id,
        title: blog.title,
        slug: blog.slug,
        category: blog.category,
        createdAt: blog.createdAt,
        excerpt: blog.meta_description || blog.meta_title || "",
        imageUrl: getImageSource(blog),
      });
    }
    timeline.sort((a, b) => {
      const left = new Date(a.createdAt || 0).getTime();
      const right = new Date(b.createdAt || 0).getTime();
      return left - right;
    });
    const currentIndex = timeline.findIndex(
      (item) =>
        String(item.slug) === String(blog?.slug) || String(item.id) === String(blog?.id)
    );
    return {
      previousBlog: currentIndex > 0 ? timeline[currentIndex - 1] : null,
      nextBlog:
        currentIndex >= 0 && currentIndex < timeline.length - 1
          ? timeline[currentIndex + 1]
          : null,
    };
  }, [otherBlogs, blog]);

  const featuredBlogs = otherBlogs.slice(0, RELATED_LIMIT);

  if (!blog) return <p className="py-20 text-center">No blog found.</p>;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("hi-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const imageSrc = getImageSource(blog);
  const blogContent =
    typeof blog?.content === "string" && blog.content.length > 0
      ? blog.content
      : null;
  const introText = blog?.meta_description || blogData.detail.introFallback;
  const showRelatedSkeletons = relatedBlogs.length === 0 && loading && featuredBlogs.length === 0;

  return (
    <div className="min-h-screen bg-cream px-4 py-10 sm:px-6 lg:px-10">
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="heading-page mx-auto max-w-4xl text-center"
      >
        {blog?.title}
      </motion.h1>
      <div className="mt-5 flex justify-center">
        <div
          className="mx-auto mt-4 h-1 w-24 rounded-full"
          style={{
            background:
              "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
          }}
        />
      </div>

      <div className="mt-8 mb-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-1">
          <Folder className="h-4 w-4 text-navy" />
          {blog?.category}
        </span>
        <span className="flex items-center gap-1">
          <User2 className="h-4 w-4 text-navy" />
          {blog?.creator?.name || "Admin"}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-4 w-4 text-navy" />
          {formatDate(blog?.createdAt)}
        </span>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start xl:gap-10">
        <div>
          <div className="img-frame relative mb-10 h-72 w-full sm:h-[450px]">
            {imageSrc ? (
              <Image src={imageSrc} alt={blog?.title} fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-cream-dark text-muted">
                Image unavailable
              </div>
            )}
          </div>

          <article className="card-trust mx-auto space-y-6 p-6 text-lg leading-relaxed sm:p-10">
            <p className="border-l-4 border-saffron pl-4 text-xl font-medium italic text-ink whitespace-pre-wrap break-words">
              {introText}
            </p>
            <div>
              {blogContent ? (
                <p className="whitespace-pre-wrap break-words leading-relaxed text-muted">
                  {blogContent}
                </p>
              ) : (
                <div className="space-y-4">
                  {blogData.detail.fallbackParagraphs.map((para: string, idx: number) => (
                    <p key={idx} className="leading-relaxed text-muted">
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </div>
            {blogData.detail.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl font-bold text-ink">{section.title}</h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
            <div className="rounded-xl border border-orange-100 bg-[#fff6ed] p-5">
              <h2 className="text-xl font-bold text-ink">{blogData.detail.closing.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{blogData.detail.closing.description}</p>
            </div>
            {blog?.creator?.name ? (
              <div className="flex flex-col items-end text-sm text-muted italic">
                <p>Author</p>
                <span>{blog.creator.name}</span>
              </div>
            ) : null}
          </article>

          {blog?.tags ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {blog.tags.split(",").map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3 py-1 text-sm text-navy"
                >
                  <Tag className="h-3 w-3" /> {tag.trim()}
                </span>
              ))}
            </div>
          ) : null}

          {(previousBlog || nextBlog) && (
            <nav
              aria-label="Adjacent blogs"
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              {previousBlog ? (
                <Link
                  href={`/blogs/${previousBlog.slug}`}
                  className="card-trust group flex items-start gap-3 p-5"
                >
                  <span className="mt-0.5 rounded-full border border-[var(--border)] bg-white p-2 text-navy">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="text-xs font-semibold tracking-wide text-navy uppercase">
                      {blogData.detail.related.previous}
                    </span>
                    <span className="mt-1 block line-clamp-2 font-bold text-ink group-hover:text-crimson">
                      {previousBlog.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {nextBlog ? (
                <Link
                  href={`/blogs/${nextBlog.slug}`}
                  className={`card-trust group flex items-start justify-end gap-3 p-5 text-right ${
                    previousBlog ? "" : "sm:col-start-2"
                  }`}
                >
                  <span>
                    <span className="text-xs font-semibold tracking-wide text-navy uppercase">
                      {blogData.detail.related.next}
                    </span>
                    <span className="mt-1 block line-clamp-2 font-bold text-ink group-hover:text-crimson">
                      {nextBlog.title}
                    </span>
                  </span>
                  <span className="mt-0.5 rounded-full border border-[var(--border)] bg-white p-2 text-navy">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ) : null}
            </nav>
          )}
        </div>

        {(showRelatedSkeletons || featuredBlogs.length > 0) && (
        <aside className="hidden lg:sticky lg:top-28 lg:self-start lg:block">
          <div className="card-trust p-5">
            <p className="eyebrow">{blogData.detail.related.eyebrow}</p>
            <h2 className="mt-2 text-xl font-bold text-crimson">
              {blogData.detail.related.sidebarTitle}
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-24 rounded-full ml-0"
              style={{
                background:
                  "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
              }}
            />
            <p className="mt-4 text-sm leading-6 text-muted">
              {blogData.detail.related.sidebarDescription}
            </p>
          </div>

          <div className="mt-4 max-h-[calc(100vh-12rem)] space-y-3 overflow-y-auto pr-1">
            {showRelatedSkeletons
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div key={`sidebar-skeleton-${index}`} className="card-trust h-24 animate-pulse bg-cream-dark" />
                ))
              : featuredBlogs.map((item) => (
                  <RelatedBlogCard key={`side-${item.slug || item.id}`} item={item} compact />
                ))}
          </div>

          <Link href="/blogs" className="btn btn-ghost mt-4 w-full">
            {blogData.detail.related.viewAll}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </aside>
        )}
      </div>

      <section className="section-shell mx-auto max-w-6xl px-0">
        <SectionHeading
          eyebrow={blogData.detail.related.eyebrow}
          title={blogData.detail.related.title}
          description={blogData.detail.related.description}
        />

        {showRelatedSkeletons ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={`grid-skeleton-${index}`} className="card-trust h-72 animate-pulse bg-cream-dark" />
            ))}
          </div>
        ) : featuredBlogs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBlogs.map((item) => (
              <RelatedBlogCard key={`grid-${item.slug || item.id}`} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted">{blogData.detail.related.empty}</p>
        )}

        <div className="mt-8 flex justify-center">
          <Link href="/blogs" className="btn btn-primary">
            {blogData.detail.related.viewAll}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default DetailsBlog;
