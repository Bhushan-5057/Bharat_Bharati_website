// store/redux/slices/testimonialSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getAllTestimonials } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";

export interface OfficeBearer {
  id: number | string;
  title: string;
  designation?: string;
  quotes?: string;
  data?: unknown;
  file_name?: string;
  cloudinary_url?: string;
  imageUrl?: string;
  twitter?: string;
  facebook?: string;
  gmail?: string;
}

const normalizeOfficeBearer = (item: any, index = 0): OfficeBearer => {
  const title = String(item?.title ?? item?.name ?? `Office Bearer ${index + 1}`).trim();

  return {
    ...item,
    id: item?.id ?? item?.office_bearer_id ?? item?.officeBearerId ?? `${title}-${index + 1}`,
    title,
    designation: item?.designation ?? "",
    quotes: item?.quotes ?? item?.quote ?? "",
    imageUrl: getImageSource(item),
  };
};

export const fetchTestimonials = createAsyncThunk<OfficeBearer[]>(
  "testimonials/fetchAll",
  async () => {
    const response = await getAllTestimonials();
    return response.map(normalizeOfficeBearer);
  }
);

interface TestimonialState {
  testimonials: OfficeBearer[];
  loading: boolean;
  error: string | null;
}

const initialState: TestimonialState = {
  testimonials: [],
  loading: false,
  error: null,
};

const testimonialSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action: PayloadAction<OfficeBearer[]>) => {
        state.loading = false;
        state.testimonials = action.payload;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch testimonials";
      });
  },
});

export default testimonialSlice.reducer;
