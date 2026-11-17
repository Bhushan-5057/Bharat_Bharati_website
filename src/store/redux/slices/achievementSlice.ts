import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getAchievementById, getAllAchievements } from "@/store/api/api";

export interface AchievementImage {
  id?: number | string;
  url?: string;
  cloudinary_url?: string;
  is_main?: boolean;
  achievement_id?: number | string;
  file_name?: string;
}

export interface Achievement {
  id: number | string;
  title: string;
  description: string;
  address: string | null;
  created_by?: number;
  creator?: { id: number; name: string };
  createdAt?: string;
  updatedAt?: string;
  images?: AchievementImage[];
}

interface AchievementApiRecord {
  id?: number | string;
  title?: string;
  name?: string;
  description?: string;
  details?: string;
  content?: string;
  address?: string | null;
  school_address?: string | null;
  created_by?: number;
  creator?: { id: number; name: string };
  createdAt?: string;
  updatedAt?: string;
  images?: AchievementImage[];
}

const toText = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value.trim() : fallback;

const toRawText = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value : fallback;

const normalizeAchievement = (
  record: AchievementApiRecord,
  index = 0
): Achievement => {
  const title = toText(record.title ?? record.name, `Achievement ${index + 1}`);
  const addressValue = record.address ?? record.school_address ?? null;

  return {
    id: record.id ?? `${title}-${index + 1}`,
    title,
    description: toRawText(record.description ?? record.details ?? record.content),
    address: typeof addressValue === "string" && addressValue.trim()
      ? addressValue.trim()
      : null,
    created_by: record.created_by,
    creator: record.creator,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    images: Array.isArray(record.images) ? record.images : [],
  };
};

interface AchievementState {
  achievements: Achievement[];
  selectedAchievement: Achievement | null;
  loading: boolean;
  error: string | null;
}

const initialState: AchievementState = {
  achievements: [],
  selectedAchievement: null,
  loading: false,
  error: null,
};

export const fetchAchievements = createAsyncThunk<
  Achievement[],
  void,
  { rejectValue: string }
>("achievements/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const response = await getAllAchievements();
    return response.map((item, index) =>
      normalizeAchievement(item as AchievementApiRecord, index)
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch achievements";
    return rejectWithValue(message);
  }
});

export const fetchAchievementById = createAsyncThunk<
  Achievement,
  number | string,
  { rejectValue: string }
>("achievements/fetchById", async (id, { rejectWithValue }) => {
  try {
    const response = await getAchievementById(id);
    if (!response) throw new Error("Achievement not found");
    return normalizeAchievement(response as AchievementApiRecord);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch achievement";
    return rejectWithValue(message);
  }
});

const achievementSlice = createSlice({
  name: "achievements",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAchievements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchAchievements.fulfilled,
        (state, action: PayloadAction<Achievement[]>) => {
          state.loading = false;
          state.achievements = action.payload;
        }
      )
      .addCase(fetchAchievements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch achievements";
      })
      .addCase(fetchAchievementById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchAchievementById.fulfilled,
        (state, action: PayloadAction<Achievement>) => {
          state.loading = false;
          state.selectedAchievement = action.payload;
        }
      )
      .addCase(fetchAchievementById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch achievement";
      });
  },
});

export default achievementSlice.reducer;
