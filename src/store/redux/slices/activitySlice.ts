import { getActivityById, getAllActivities } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";
import { activityOrEventImageUrl } from "@/app/lib/imageHelper";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface ActivityImage {
  id?: number | string;
  file_name?: string;
  url?: string;
  cloudinary_url?: string;
  is_main?: boolean;
}

export interface Activity {
  id: number | string;
  title: string;
  description?: string;
  file_name?: string;
  url?: string;
  cloudinary_url?: string;
  cloudinaryUrl?: string;
  data?: unknown;
  event_date?: string;
  event_time?: string;
  start_time?: string;
  end_time?: string;
  date?: string;
  end_date?: string;
  time?: string;
  venue?: string;
  imageUrl?: string;
  images?: ActivityImage[];
  main_image?: ActivityImage | null;
  created_by?: number;
  creator?: { id: number; name: string };
}

const normalizeActivity = (activity: any, index = 0): Activity => {
  const title = String(activity?.title ?? activity?.name ?? `Activity ${index + 1}`).trim();
  const id = activity?.id ?? activity?.activity_id ?? activity?.activityId ?? createIdFallback(title, index);

  return {
    ...activity,
    id,
    title,
    description: activity?.description ?? activity?.details ?? activity?.content ?? "",
    images: Array.isArray(activity?.images) ? activity.images : [],
    main_image: activity?.main_image ?? null,
    imageUrl: activityOrEventImageUrl(activity) || getImageSource(activity) || undefined,
  };
};

const createIdFallback = (title: string, index: number) =>
  `${title || "activity"}-${index + 1}`;

interface ActivityState {
  activities: Activity[];
  selectedActivity: Activity | null;
  loading: boolean;
  error: string | null;
}

const initialState: ActivityState = {
  activities: [],
  selectedActivity: null,
  loading: false,
  error: null,
};


export const fetchAllActivities = createAsyncThunk<
  Activity[], 
  void,       
  { rejectValue: string }
>("activities/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const response = await getAllActivities();
    return response.map(normalizeActivity);
  } catch (err: unknown) {
    if (err instanceof Error) return rejectWithValue(err.message);
    return rejectWithValue("An unknown error occurred");
  }
});


export const fetchActivityById = createAsyncThunk<
  Activity, 
  number | string,
  { rejectValue: string }
>("activities/fetchById", async (id, { rejectWithValue }) => {
  try {
    const response = await getActivityById(id);
    if (!response) throw new Error("Activity not found");
    return normalizeActivity(response);
  } catch (err: unknown) {
    if (err instanceof Error) return rejectWithValue(err.message);
    return rejectWithValue("An unknown error occurred");
  }
});

const activitySlice = createSlice({
  name: "activities",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllActivities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllActivities.fulfilled, (state, action: PayloadAction<Activity[]>) => {
        state.loading = false;
        state.activities = action.payload;
      })
      .addCase(fetchAllActivities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch activities";
      })

      .addCase(fetchActivityById.pending, (state) => {
        // Avoid full-page skeleton when switching between activities
        if (!state.activities.length && !state.selectedActivity) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchActivityById.fulfilled, (state, action: PayloadAction<Activity>) => {
        state.loading = false;
        state.selectedActivity = action.payload;
      })
      .addCase(fetchActivityById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch activity";
      });
  },
});

export default activitySlice.reducer;
