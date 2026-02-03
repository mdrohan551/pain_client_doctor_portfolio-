import { api } from "./api";

export const servicesApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllServices: build.query({
      query: (params) => ({
        url: "/services",
        params,
      }),
      // Provides individual tags for each service and a general LIST tag
      providesTags: (result) =>
        result?.data
          ? [
            ...result.data.map(({ id }) => ({ type: "Service", id })),
            { type: "Service", id: "LIST" },
          ]
          : [{ type: "Service", id: "LIST" }],
    }),

    getServiceDetails: build.query({
      query: (id) => `/services/${id}`,
      // Specific tag for the individual service view
      providesTags: (result, error, id) => [{ type: "Service", id }],
    }),

    addService: build.mutation({
      query: (body) => ({
        url: "/services",
        method: "POST",
        body,
      }),
      // Invalidates the list and the dashboard
      invalidatesTags: [
        { type: "Service", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),

    updateService: build.mutation({
      query: ({ id, formData }) => ({
        url: `/services/${id}`,
        method: "POST", 
        body: formData,
    
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Service", id },
        { type: "Service", id: "LIST" },
      ],
    }),

    deleteService: build.mutation({
      query: (id) => ({
        url: `/services/${id}`,
        method: "DELETE",
      }),
      // Removes the service from cache and refreshes the list and dashboard
      invalidatesTags: (result, error, id) => [
        { type: "Service", id },
        { type: "Service", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),
  }),
});

export const {
  useGetAllServicesQuery,
  useGetServiceDetailsQuery,
  useAddServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} = servicesApi;