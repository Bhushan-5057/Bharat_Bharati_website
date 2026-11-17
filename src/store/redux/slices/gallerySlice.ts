import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getAllImages, getImagesBId } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";

export interface GalleryImage {
  id: number | string;
  file_name?: string;
  data?: unknown;
  url?: string;
  cloudinary_url?: string;
  imageUrl?: string;
}

const normalizeGalleryImage = (image: any, index = 0): GalleryImage => ({
  ...image,
  id: image?.id ?? image?.gallery_image_id ?? image?.galleryImageId ?? `gallery-${index + 1}`,
  imageUrl: getImageSource(image),
});

export const fetchAllGalleryImages = createAsyncThunk<GalleryImage[]>(
  "gallery/fetchAll",
  async () => {
    const response = await getAllImages();
    return response.map(normalizeGalleryImage);
  }
);

export const fetchGalleryImageById = createAsyncThunk<GalleryImage, number>(
  "gallery/fetchById",
  async (id: number) => {
    const response = await getImagesBId(id);
    return normalizeGalleryImage(response);
  }
);

interface GalleryState {
  images: GalleryImage[];
  selectedImage: GalleryImage | null;
  loading: boolean;
  error: string | null;
}

const initialState: GalleryState = {
  images: [],
  selectedImage: null,
  loading: false,
  error: null,
};

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllGalleryImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllGalleryImages.fulfilled, (state, action: PayloadAction<GalleryImage[]>) => {
        state.loading = false;
        state.images = action.payload;
      })
      .addCase(fetchAllGalleryImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch gallery images";
      });

    builder
      .addCase(fetchGalleryImageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGalleryImageById.fulfilled, (state, action: PayloadAction<GalleryImage>) => {
        state.loading = false;
        state.selectedImage = action.payload;
      })
      .addCase(fetchGalleryImageById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch image by ID";
      });
  },
});

export default gallerySlice.reducer;
