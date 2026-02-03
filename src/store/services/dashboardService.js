import { api } from "./api";

export const dashboardApi = api.injectEndpoints({
  endpoints: (build) => ({
    getDashboardStats: build.query({
      query: () => "/dashboard",
      // Fix: Use a specific ID for the dashboard to make invalidation precise
      providesTags: [{ type: "Dashboard", id: "STATS" }],
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;