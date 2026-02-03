import { api } from "./api";

export const pagesApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllPages: build.query({
      query: (params) => ({
        url: "/pages",
        params,
      }),
      transformResponse: (response) => ({
        getAllPages: response.data || [],
        totalCount: response.data?.length || 0,
      }),
      // Provides tags for the list and each page using its unique key
      providesTags: (result) =>
        result?.getAllPages
          ? [
              ...result.getAllPages.map(({ key }) => ({ type: "Page", id: key })),
              { type: "Page", id: "LIST" },
            ]
          : [{ type: "Page", id: "LIST" }],
    }),

    getPageDetails: build.query({
      query: (key) => `/pages/${key}`,
      transformResponse: (response) => response.data,
      // Uses the 'key' as the unique ID for this specific cache entry
      providesTags: (result, error, key) => [{ type: "Page", id: key }],
    }),

    addPage: build.mutation({
      query: (body) => ({
        url: "/pages",
        method: "POST",
        body,
      }),
      // Invalidates the list so the new page appears instantly
      invalidatesTags: [{ type: "Page", id: "LIST" }],
    }),

    updatePage: build.mutation({
      query: ({ key, formData }) => ({
        url: `/pages/${key}`,
        method: "PUT",
        body: formData,
      }),
      // Invalidates the specific page key and the list
      invalidatesTags: (result, error, { key }) => [
        { type: "Page", id: key },
        { type: "Page", id: "LIST" },
      ],
    }),

    deletePage: build.mutation({
      query: (key) => ({
        url: `/pages/${key}`,
        method: "DELETE",
      }),
      // Removes the specific page from cache and refreshes lists
      invalidatesTags: (result, error, key) => [
        { type: "Page", id: key },
        { type: "Page", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllPagesQuery,
  useGetPageDetailsQuery,
  useAddPageMutation,
  useUpdatePageMutation,
  useDeletePageMutation,
} = pagesApi;