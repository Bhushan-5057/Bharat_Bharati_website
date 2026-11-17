import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getAllFeatures } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";

export interface Feature {
  id: number | string;
  title: string;
  description?: string;
  file_name?: string;
  url?: string;
  cloudinary_url?: string;
  imageUrl?: string;
  creator?: { id?: number | string; name?: string };
}

const normalizeFeature = (feature: any, index = 0): Feature => ({
  ...feature,
  id: feature?.id ?? feature?.service_id ?? feature?.serviceId ?? `feature-${index + 1}`,
  title: feature?.title ?? feature?.name ?? `Feature ${index + 1}`,
  description: feature?.description ?? "",
  imageUrl: getImageSource(feature),
});

export const fetchFeatures = createAsyncThunk<Feature[]>(
  "features/fetchAll",
  async () => {
    const response = await getAllFeatures();
    return response.map(normalizeFeature);
  }
);

interface FeatureState {
  features: Feature[];
  loading: boolean;
  error: string | null;
}

const initialState: FeatureState = {
  features: [],
  loading: false,
  error: null,
};

const featuresSlice = createSlice({
  name: "features",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeatures.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeatures.fulfilled, (state, action: PayloadAction<Feature[]>) => {
        state.loading = false;
        state.features = action.payload;
      })
      .addCase(fetchFeatures.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch features";
      });
  },
});

export default featuresSlice.reducer;
