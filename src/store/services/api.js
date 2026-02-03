import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logoutUser } from "./authService";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || "https://api.example.com",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("accept", "application/json");
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    api.dispatch(logoutUser());
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  keepUnusedDataFor: 0,
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Auth",
    "User",
    "Tenant",
    "Subscription",
    "Admin",
    "Contact",
    "SubscriptionInvoice",
    "Lead",
    "Messages",
    "Conversations",
    "WorkHour",
    "Appointment",
    "Widget",
    "TenantUser",
    "Doctor",
    "Service",
    "Blog",
    "Dashboard",
    "Page",
    "Settings",
    "Testimonial",
    "FAQ",
  ],
  endpoints: () => ({}),
});
