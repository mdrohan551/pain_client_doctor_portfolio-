import { api } from "./api";

export const faqApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllFAQs: build.query({
      query: (params) => ({
        url: "/faqs",
        params,
      }),
      // Provides tags for the list and each individual FAQ
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "FAQ", id })),
              { type: "FAQ", id: "LIST" },
            ]
          : [{ type: "FAQ", id: "LIST" }],
    }),

    getFAQDetails: build.query({
      query: (id) => `/faqs/${id}`,
      // Specific tag for the individual FAQ detail view
      providesTags: (result, error, id) => [{ type: "FAQ", id }],
    }),

    addFAQ: build.mutation({
      query: (body) => ({
        url: "/faqs",
        method: "POST",
        body,
      }),
      // Invalidates the list and the dashboard summary
      invalidatesTags: [
        { type: "FAQ", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),

    updateFAQ: build.mutation({
      query: ({ id, ...body }) => ({
        url: `/faqs/${id}`,
        method: "PUT",
        body,
      }),
      // Invalidates both the specific FAQ and the list
      invalidatesTags: (result, error, { id }) => [
        { type: "FAQ", id },
        { type: "FAQ", id: "LIST" },
      ],
    }),

    deleteFAQ: build.mutation({
      query: (id) => ({
        url: `/faqs/${id}`,
        method: "DELETE",
      }),
      // Removes the FAQ from cache and updates the list and dashboard
      invalidatesTags: (result, error, id) => [
        { type: "FAQ", id },
        { type: "FAQ", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),
  }),
});

export const {
  useGetAllFAQsQuery,
  useGetFAQDetailsQuery,
  useAddFAQMutation,
  useUpdateFAQMutation,
  useDeleteFAQMutation,
} = faqApi;