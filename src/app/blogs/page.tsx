"use client";

import { fetchAllBlogsThunk } from "@/store/redux/slices/blogSlice";
import { AppDispatch, RootState } from "@/store/redux/store";
import { BookOpen, ChevronRight, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import HeroSection from "@/app/components/HeroSection";
import blogData from "../../data/blogs.json";

function BlogsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { blogs, loading } = useSelector((state: RootState) => state.blogs);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const formatBlogDate = (value?: string) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const categories = useMemo(() => {
    const cats = blogs.map((b) => b.category || "Uncategorized");
    return ["All", ...new Set(cats)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        selectedCategory === "All" || blog.category === selectedCategory;
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.category?.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [blogs, search, selectedCategory]);

  useEffect(() => {
    dispatch(fetchAllBlogsThunk());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-cream">
      <HeroSection
        subtitle={blogData.listing.eyebrow}
        title={blogData.listing.title}
        description={blogData.listing.description}
        icon={<BookOpen className="h-5 w-5 text-navy" aria-hidden />}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {blogData.listing.highlights.map((item) => (
              <div key={item.title} className="card-trust p-5">
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-3">
              {loading ? (
                <p className="text-center text-muted">Loading blogs...</p>
              ) : filteredBlogs.length === 0 ? (
                <p className="text-center text-muted">No blogs found.</p>
              ) : (
                <div className="grid gap-6">
                  {filteredBlogs.map((item) => (
                    <article
                      key={item.id}
                      className="card-trust group grid overflow-hidden md:grid-cols-2"
                    >
                      <div className="relative order-1 h-52 md:order-2 md:h-auto">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title || "blog"}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full min-h-52 items-center justify-center bg-cream-dark text-muted">
                            Image unavailable
                          </div>
                        )}
                      </div>
                      <div className="order-2 flex flex-col justify-between p-6 md:order-1">
                        <div>
                          <span className="text-xs font-semibold tracking-wide text-saffron uppercase">
                            {item?.category || "Uncategorized"}
                          </span>
                          <h3 className="mt-2 line-clamp-2 text-xl font-bold text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                            {item.meta_description ||
                              item.meta_title ||
                              blogData.listing.defaultExcerpt}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <p className="text-sm text-muted">{formatBlogDate(item.createdAt)}</p>
                          <button
                            type="button"
                            onClick={() => router.push(`/blogs/${item?.slug}`)}
                            className="btn btn-primary !min-h-9 !px-4 text-sm"
                          >
                            Details
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="order-1 space-y-4 lg:order-2 lg:col-span-1 lg:sticky lg:top-28 self-start">
              <div className="card-trust p-4">
                <label className="flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2">
                  <Search className="h-4 w-4 text-muted" />
                  <input
                    type="search"
                    placeholder="Search blogs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    aria-label="Search blogs"
                  />
                </label>
              </div>
              <div className="card-trust p-4">
                <h4 className="mb-3 text-lg font-semibold text-ink">Categories</h4>
                <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                          selectedCategory === cat
                            ? "bg-crimson text-white"
                            : "text-ink hover:bg-cream-dark"
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-trust p-4">
                <h4 className="mb-3 text-lg font-semibold text-ink">{blogData.sidebar.heading}</h4>
                <p className="text-sm leading-6 text-muted">{blogData.sidebar.description}</p>
                <ul className="mt-4 space-y-2">
                  {blogData.sidebar.points.map((point) => (
                    <li key={point} className="text-sm leading-6 text-ink">
                      <span className="mr-2 text-saffron">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogsPage;
