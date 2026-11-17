import { getContactDetails } from "@/store/api/api";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ContactDetails {
  id: number | string;
  phone: string;
  email: string;
  address: string;
}

interface ContactDetailsState {
  contact: ContactDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: ContactDetailsState = {
  contact: null,
  loading: false,
  error: null,
};

export const fetchContactDetails = createAsyncThunk<ContactDetails | null>(
  "contactDetails/fetch",
  async () => {
    const data = await getContactDetails();
    const first = Array.isArray(data) ? data[0] : data;
    if (!first) return null;
    return {
      id: first.id,
      phone: first.phone || "",
      email: first.email || "",
      address: first.address || "",
    };
  }
);

const contactDetailsSlice = createSlice({
  name: "contactDetails",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchContactDetails.fulfilled,
        (state, action: PayloadAction<ContactDetails | null>) => {
          state.loading = false;
          state.contact = action.payload;
        }
      )
      .addCase(fetchContactDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load contact details";
      });
  },
});

export default contactDetailsSlice.reducer;
