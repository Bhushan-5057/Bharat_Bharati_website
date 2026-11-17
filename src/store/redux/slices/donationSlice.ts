import { getAllDonations } from "@/store/api/api";
import { getImageSource } from "@/app/lib/uilts";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";


export interface Donation {
  id: number | string;
  account_holder_name?: string;
  account_number?: string;
  bank_name?: string;
  ifsc_code?: string;
  upi_id?: string;
  file_name?: string;
  cloudinary_url?: string;
  data?: unknown;
  imageUrl?: string;
}

const normalizeDonation = (donation: any, index = 0): Donation => ({
  ...donation,
  id: donation?.id ?? donation?.donation_id ?? donation?.donationId ?? `donation-${index + 1}`,
  account_holder_name:
    donation?.account_holder_name ?? donation?.accountHolderName ?? donation?.account_holder ?? "",
  account_number:
    donation?.account_number ?? donation?.accountNumber ?? "",
  bank_name:
    donation?.bank_name ?? donation?.bankName ?? "",
  ifsc_code:
    donation?.ifsc_code ?? donation?.ifscCode ?? "",
  upi_id:
    donation?.upi_id ?? donation?.upiId ?? "",
  imageUrl: getImageSource(donation),
});

interface DonationState {
  donations: Donation[];
  loading: boolean;
  error: string | null;
}

const initialState: DonationState = {
  donations: [],
  loading: false,
  error: null,
};

export const fetchDonations = createAsyncThunk<Donation[]>("donations/fetchAll", async () => {
  const data = await getAllDonations();
  return data.map(normalizeDonation);
});

const donationSlice = createSlice({
  name: "donations",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDonations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDonations.fulfilled, (state, action: PayloadAction<Donation[]>) => {
        state.loading = false;
        state.donations = action.payload;
      })
      .addCase(fetchDonations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch donations";
      });
  },
});

export default donationSlice.reducer;
