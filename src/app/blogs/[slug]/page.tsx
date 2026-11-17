import { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailsBlog, { type RelatedBlog } from "./DetailBlog";
import { getBlogBySlug, getAllBlogs } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";
import blogData from "../../../data/blogs.json";

type PageProps = {
  params: Promise<{ slug: any }>;
};

function toRelatedBlog(blog: any, index = 0): RelatedBlog {
  return {
    id: blog?.id ?? blog?.blog_id ?? `blog-${index + 1}`,
    title: blog?.title ?? `Blog ${index + 1}`,
    slug: blog?.slug ?? String(blog?.id ?? index + 1),
    category: blog?.category || "Uncategorized",
    createdAt: blog?.createdAt,
    excerpt: blog?.meta_description || blog?.meta_title || "",
    imageUrl: getImageSource(blog),
  };
}
 
 
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const blog = await getBlogBySlug((await params).slug);
 
    if (!blog) {
      return {
        title: "Blog Not Found | Bharat Bharati Trust",
        description: blogData.detail.introFallback,
      };
    }
    const imageSrc = getImageSource(blog);
 
    return {
      title: blog.meta_title ?? blog.title,
      description: blog.meta_description ?? blogData.detail.introFallback,
      openGraph: {
        title: blog.meta_title ?? blog.title,
        description: blog.meta_description ?? blogData.detail.introFallback,
        images: imageSrc ? [imageSrc] : [],
      },
    };
  } catch (error) {
    console.error("Metadata fetch failed:", error);
    return {
      title: "Blogs | Bharat Bharati Trust",
      description: blogData.listing.description,
    };
  }
}
 
 
export const dynamicParams = true;
 
export async function generateStaticParams() {
  try {
    const blogs = await getAllBlogs();
    return blogs.map((blog: { slug: string }) => ({ slug: blog.slug }));
  } catch (error) {
    console.error("Failed to fetch blogs at build time:", error);
    return [];
  }
}
 
export default async function Page(props: PageProps) {
  const { params } = props;
  const slug = (await params).slug;

  try {
    const [blog, allBlogs] = await Promise.all([
      getBlogBySlug(slug),
      getAllBlogs().catch((error) => {
        console.error("Related blogs fetch failed:", error);
        return [];
      }),
    ]);

    if (!blog) return notFound();

    const relatedBlogs = (Array.isArray(allBlogs) ? allBlogs : [])
      .map(toRelatedBlog)
      .filter(
        (item) =>
          String(item.slug) !== String(blog.slug) &&
          String(item.id) !== String(blog.id)
      );

    return <DetailsBlog blog={blog} relatedBlogs={relatedBlogs} />;
  } catch (error) {
    console.error("Blog fetch failed:", error);
    return notFound();
  }
}
 
 
 
 
