import { configureStore } from "@reduxjs/toolkit";
import bannerReducer from "./slices/bannerSlice";
import fetchReducer from "./slices/featuresSlice";
import testimonialReducer from "./slices/testimonialSlice";
import appointmentReducer from "./slices/appointmentSlice";
import certificateReducer from "./slices/certificateSlice";
import eventReducer from "@/store/redux/slices/eventSlice";
import activitieReducer from "@/store/redux/slices/activitySlice";
import achievementReducer from "./slices/achievementSlice";
import cityReducer from "./slices/citySlice";
import cityDetailReducer from "./slices/cityDetailSlice";
import galleryReducer from "@/store/redux/slices/gallerySlice";
import videosReducer from "@/store/redux/slices/videoSlice";
import donationReducer from "@/store/redux/slices/donationSlice";
import contactDetailsReducer from "@/store/redux/slices/contactDetailsSlice";
import blogReducer from "@/store/redux/slices/blogSlice";
import membersReducer from "@/store/redux/slices/membersSlice";

export const store = configureStore({
  reducer: {
    banners: bannerReducer,
    features: fetchReducer,
    testimonials: testimonialReducer,
    appointment: appointmentReducer,
    certificate: certificateReducer,
    events: eventReducer,
    activities: activitieReducer,
    achievements: achievementReducer,
    cities: cityReducer,
    cityDetail: cityDetailReducer,
    gallery: galleryReducer,
    videos: videosReducer,
    donations: donationReducer,
    contactDetails: contactDetailsReducer,
    blogs: blogReducer,
    members: membersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
