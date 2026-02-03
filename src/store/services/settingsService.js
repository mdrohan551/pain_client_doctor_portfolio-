import { api } from "./api";

export const settingsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getSettings: build.query({
      query: () => "/settings",
      // Fix: Use a specific ID for global settings
      providesTags: [{ type: "Settings", id: "GENERAL" }],
    }),
    
    updateSettings: build.mutation({
      query: ({ formData }) => ({
        url: `/settings`,
        method: "POST",
        body: formData,
      }),
      // Fix: Explicitly invalidate the general settings cache
      invalidatesTags: [{ type: "Settings", id: "GENERAL" }],
    }),
  }),
});

export const { useGetSettingsQuery, useUpdateSettingsMutation } = settingsApi;