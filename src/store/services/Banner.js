import { api } from "./api";

export const bannersApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllBanners: build.query({
      query: (params) => ({
        url: "/banners",
        params,
      }),
      transformResponse: (response) => ({
        getAllBanners: response.getAllBanners || [],
        totalCount: response.totalCount || 0,
      }),
      // Fix: Provide specific ID and LIST tags
      providesTags: (result) =>
        result?.getAllBanners
          ? [
              ...result.getAllBanners.map(({ id }) => ({ type: "Banner", id })),
              { type: "Banner", id: "LIST" },
            ]
          : [{ type: "Banner", id: "LIST" }],
    }),

    getActiveBanners: build.query({
      query: () => "/banners/active",
      transformResponse: (response) => response.activeBanners || [],
      // Fix: Provide list tag
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Banner", id })),
              { type: "Banner", id: "LIST" },
            ]
          : [{ type: "Banner", id: "LIST" }],
    }),

    getBannerDetails: build.query({
      query: (id) => `/banners/${id}`,
      providesTags: (result, error, id) => [{ type: "Banner", id }],
    }),

    addBanner: build.mutation({
      query: (body) => ({
        url: "/banners",
        method: "POST",
        body,
      }),
      // Fix: Invalidate the list to trigger auto-refresh
      invalidatesTags: [{ type: "Banner", id: "LIST" }],
    }),

    updateBanner: build.mutation({
      query: ({ id, formData }) => ({
        url: `/banners/${id}`,
        method: "POST",
        body: formData,
      }),
      // Fix: Invalidate specific ID and the list
      invalidatesTags: (result, error, { id }) => [
        { type: "Banner", id },
        { type: "Banner", id: "LIST" },
      ],
    }),

    updateBannerStatus: build.mutation({
      query: ({ id, status }) => ({
        url: `/banners/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Banner", id },
        { type: "Banner", id: "LIST" },
      ],
    }),

    updateBannerSortOrder: build.mutation({
      query: (bannerOrders) => ({
        url: "/banners/sort-order",
        method: "PATCH",
        body: { banners: bannerOrders },
      }),
      invalidatesTags: [{ type: "Banner", id: "LIST" }],
    }),

    deleteBanner: build.mutation({
      query: (id) => ({
        url: `/banners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Banner", id },
        { type: "Banner", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllBannersQuery,
  useGetActiveBannersQuery,
  useGetBannerDetailsQuery,
  useAddBannerMutation,
  useUpdateBannerMutation,
  useUpdateBannerStatusMutation,
  useUpdateBannerSortOrderMutation,
  useDeleteBannerMutation,
} = bannersApi;