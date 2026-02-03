import { api } from "./api";

export const appointmentsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllAppointments: build.query({
      query: (params) => ({
        url: "/appointments",
        params,
      }),
      providesTags: ["Appointment"],
    }),

    getAppointmentDetails: build.query({
      query: (id) => `/appointments/${id}`,
      providesTags: ["Appointment"],
    }),

    createAppointment: build.mutation({
      query: (body) => ({
        url: "/appointments",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }),
      invalidatesTags: ["Appointment"],
    }),

    updateAppointmentStatus: build.mutation({
      query: ({ id, status }) => ({
        url: `/appointments/${id}`,
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }),
      invalidatesTags: ["Appointment"],
    }),

    deleteAppointment: build.mutation({
      query: (id) => ({
        url: `/appointments/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Appointment"],
    }),
  }),
});

export const {
  useGetAllAppointmentsQuery,
  useGetAppointmentDetailsQuery,
  useCreateAppointmentMutation,
  useUpdateAppointmentStatusMutation,
  useDeleteAppointmentMutation,
} = appointmentsApi;
