import { getAllEvents, getEventById, getUpcomingEvents } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";
import { activityOrEventImageUrl } from "@/app/lib/imageHelper";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface EventImage {
  id?: number | string;
  file_name?: string;
  url?: string;
  cloudinary_url?: string;
  is_main?: boolean;
}

export interface Event {
  id: number | string;
  title: string;
  description?: string;
  file_name?: string;
  cloudinary_url?: string;
  url?: string;
  imageUrl?: string;
  images?: EventImage[];
  main_image?: EventImage | null;
  event_date?: string;
  end_date?: string;
  event_time?: string;
  start_time?: string;
  end_time?: string;
  venue?: string;
}

interface EventApiRecord {
  id?: number | string;
  event_id?: number | string;
  eventId?: number | string;
  title?: string;
  name?: string;
  description?: string;
  details?: string;
  content?: string;
  file_name?: string;
  cloudinary_url?: string;
  url?: string;
  images?: EventImage[];
  main_image?: EventImage | null;
  event_date?: string;
  end_date?: string;
  event_time?: string;
  start_time?: string;
  end_time?: string;
  venue?: string;
}

const toText = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value.trim() : fallback;

const toRawText = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value : fallback;

const normalizeEvent = (record: EventApiRecord, index = 0): Event => {
  const title = toText(record.title ?? record.name, `Event ${index + 1}`);

  return {
    ...record,
    id: record.id ?? record.event_id ?? record.eventId ?? `${title}-${index + 1}`,
    title,
    description: toRawText(record.description ?? record.details ?? record.content),
    file_name: record.file_name,
    cloudinary_url: record.cloudinary_url,
    url: record.url,
    images: Array.isArray(record.images) ? record.images : [],
    main_image: record.main_image ?? null,
    event_date: record.event_date,
    end_date: record.end_date,
    event_time: record.event_time,
    start_time: record.start_time,
    end_time: record.end_time,
    venue: record.venue,
    imageUrl: activityOrEventImageUrl(record) || getImageSource(record) || undefined,
  };
};

interface EventState {
  events: Event[];
  upcomingEvents: Event[];
  selectedEvent: Event | null;
  loading: boolean;
  error: string | null;
}

const initialState: EventState = {
  events: [],
  upcomingEvents: [],
  selectedEvent: null,
  loading: false,
  error: null,
};

export const fetchEvents = createAsyncThunk<
  Event[],
  void,
  { rejectValue: string }
>("events/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const response = await getAllEvents();
    return response.map((item, index) =>
      normalizeEvent(item as EventApiRecord, index)
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch events";
    return rejectWithValue(message);
  }
});

export const fetchUpcomingEvents = createAsyncThunk<
  Event[],
  void,
  { rejectValue: string }
>("events/fetchUpcoming", async (_, { rejectWithValue }) => {
  try {
    const response = await getUpcomingEvents();
    return response.map((item, index) =>
      normalizeEvent(item as EventApiRecord, index)
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch upcoming events";
    return rejectWithValue(message);
  }
});

export const fetchEventById = createAsyncThunk<
  Event,
  number | string,
  { rejectValue: string }
>("events/fetchById", async (id, { rejectWithValue }) => {
  try {
    const response = await getEventById(id);
    if (!response) throw new Error("Event not found");
    return normalizeEvent(response as EventApiRecord);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch event";
    return rejectWithValue(message);
  }
});

const eventSlice = createSlice({
  name: "events",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action: PayloadAction<Event[]>) => {
        state.loading = false;
        state.events = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch events";
      })
      .addCase(fetchUpcomingEvents.fulfilled, (state, action: PayloadAction<Event[]>) => {
        state.upcomingEvents = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchEventById.pending, (state) => {
        // Avoid full-page skeleton when switching between events
        if (!state.events.length && !state.selectedEvent) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchEventById.fulfilled, (state, action: PayloadAction<Event>) => {
        state.loading = false;
        state.selectedEvent = action.payload;
      })
      .addCase(fetchEventById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch event";
      });
  },
});

export default eventSlice.reducer;
