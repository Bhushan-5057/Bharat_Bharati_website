import { getAllCities } from "@/store/api/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface CityState {
  cities: any[];
  loading: boolean;
  error: string | null;
}

const initialState: CityState = {
  cities: [],
  loading: false,
  error: null,
};

export const fetchCities = createAsyncThunk("cities/fetchAll", async () => {
  const data = await getAllCities();
  return Array.isArray(data) ? data : [];
});

const citySlice = createSlice({
  name: "cities",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload;
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch cities";
      });
  },
});

export default citySlice.reducer;
