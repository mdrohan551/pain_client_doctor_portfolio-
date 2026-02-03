import { api } from "./api";

export const testimonialsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllTestimonials: build.query({
      query: (params) => ({
        url: "/testimonials",
        params,
      }),
      // Fix: Map results to specific IDs + a LIST identifier
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Testimonial", id })),
              { type: "Testimonial", id: "LIST" },
            ]
          : [{ type: "Testimonial", id: "LIST" }],
    }),

    getTestimonialDetails: build.query({
      query: (id) => `/testimonials/${id}`,
      // Fix: Specific tag for the individual item
      providesTags: (result, error, id) => [{ type: "Testimonial", id }],
    }),

    addTestimonial: build.mutation({
      query: (body) => ({
        url: "/testimonials",
        method: "POST",
        body,
      }),
      // Fix: Invalidate List and Dashboard stats
      invalidatesTags: [
        { type: "Testimonial", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),

    updateTestimonial: build.mutation({
      query: ({ id, formData }) => ({
        url: `/testimonials/${id}`,
        method: "PUT",
        body: formData,
      }),
      // Fix: Invalidate the specific item and the list
      invalidatesTags: (result, error, { id }) => [
        { type: "Testimonial", id },
        { type: "Testimonial", id: "LIST" },
      ],
    }),

    deleteTestimonial: build.mutation({
      query: (id) => ({
        url: `/testimonials/${id}`,
        method: "DELETE",
      }),
      // Fix: Clean up specific ID and refresh list/dashboard
      invalidatesTags: (result, error, id) => [
        { type: "Testimonial", id },
        { type: "Testimonial", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),
  }),
});

export const {
  useGetAllTestimonialsQuery,
  useGetTestimonialDetailsQuery,
  useAddTestimonialMutation,
  useUpdateTestimonialMutation,
  useDeleteTestimonialMutation,
} = testimonialsApi;