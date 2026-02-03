import { api } from "./api";

export const doctorsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllDoctors: build.query({
      query: (params) => ({
        url: "/doctors",
        params,
      }),
      // Provides tags for the list and each individual doctor
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Doctor", id })),
              { type: "Doctor", id: "LIST" },
            ]
          : [{ type: "Doctor", id: "LIST" }],
    }),

    getDoctorDetails: build.query({
      query: (id) => `/doctors/${id}`,
      // Provides a tag for a specific doctor's detail view
      providesTags: (result, error, id) => [{ type: "Doctor", id }],
    }),

    addDoctor: build.mutation({
      query: (body) => ({
        url: "/doctors",
        method: "POST",
        body,
      }),
      // Invalidates the list and the dashboard stats
      invalidatesTags: [
        { type: "Doctor", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),

    updateDoctor: build.mutation({
      query: ({ id, formData }) => ({
        url: `/doctors/${id}`,
        method: "PUT",
        body: formData,
      }),
      // Invalidates the specific doctor and the list
      invalidatesTags: (result, error, { id }) => [
        { type: "Doctor", id },
        { type: "Doctor", id: "LIST" },
      ],
    }),

    deleteDoctor: build.mutation({
      query: (id) => ({
        url: `/doctors/${id}`,
        method: "DELETE",
      }),
      // Removes the specific doctor from cache and refreshes the list/dashboard
      invalidatesTags: (result, error, id) => [
        { type: "Doctor", id },
        { type: "Doctor", id: "LIST" },
        { type: "Dashboard", id: "STATS" },
      ],
    }),
  }),
});

export const {
  useGetAllDoctorsQuery,
  useGetDoctorDetailsQuery,
  useAddDoctorMutation,
  useUpdateDoctorMutation,
  useDeleteDoctorMutation,
} = doctorsApi;