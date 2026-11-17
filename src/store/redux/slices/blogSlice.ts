import { getAllBlogs, getBlogBySlug } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Blog {
    id: number | string;
    title: string;
    slug: string;
    meta_title?: string;
    meta_description?: string;
    content?: string;
    tags?: string;
    category?: string;
    createdAt?: string;
    file_name?: string;
    data?: unknown;
    url?: string;
    cloudinary_url?: string;
    imageUrl?: string;
    creator?: { id?: number | string; name?: string };
}

const normalizeBlog = (blog: any, index = 0): Blog => ({
    ...blog,
    id: blog?.id ?? blog?.blog_id ?? blog?.blogId ?? `blog-${index + 1}`,
    title: blog?.title ?? `Blog ${index + 1}`,
    slug: blog?.slug ?? String(blog?.id ?? index + 1),
    imageUrl: getImageSource(blog),
});

export const fetchAllBlogsThunk = createAsyncThunk<Blog[]>(
    "blog/fetchAll",
    async () => {
        const response = await getAllBlogs();
        return response.map(normalizeBlog);
    }
);

export const fetchBlogBySlugThunk = createAsyncThunk<Blog, string>(
    "blog/fetchBySlug",
    async (slug:string) => {
        const response = await getBlogBySlug(slug);
        return normalizeBlog(response);
    }
);

interface BlogsState {
    blogs: Blog[];
    selectedBlog: Blog | null;
    loading: boolean;
    error: string | null;
}

const initialState: BlogsState = {
    blogs: [],
    selectedBlog: null,
    loading: false,
    error: null,
};

const blogSlice = createSlice({
    name: "blog",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllBlogsThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllBlogsThunk.fulfilled, (state, action: PayloadAction<Blog[]>) => {
                state.loading = false;
                state.blogs = action.payload;
            })
            .addCase(fetchAllBlogsThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch blogs";
            })
            .addCase(fetchBlogBySlugThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.selectedBlog = null;
            })
            .addCase(fetchBlogBySlugThunk.fulfilled, (state, action: PayloadAction<Blog>) => {
                state.loading = false;
                state.selectedBlog = action.payload;
            })
            .addCase(fetchBlogBySlugThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch blog";
            });
    },
});

export default blogSlice.reducer;
