import { api } from "./api";

export const contactsApi = api.injectEndpoints({
  endpoints: (build) => ({
    // Public contact form
    addContact: build.mutation({
      query: (body) => ({
        url: "/contacts",
        method: "POST",
        body,
      }),
      // Fix: Invalidate the list so admin view updates when a new message arrives
      invalidatesTags: [{ type: "Contact", id: "LIST" }],
    }),

    // Admin: get all contacts
    getAllContacts: build.query({
      query: (params) => ({
        url: "/contacts",
        params,
      }),
      // Fix: Provide both individual and list-level tags
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Contact", id })),
              { type: "Contact", id: "LIST" },
            ]
          : [{ type: "Contact", id: "LIST" }],
    }),

    // Admin: get single contact
    getContactDetails: build.query({
      query: (id) => `/contacts/${id}`,
      // Fix: Provide specific ID tag
      providesTags: (result, error, id) => [{ type: "Contact", id }],
    }),

    // Admin: delete contact
    deleteContact: build.mutation({
      query: (id) => ({
        url: `/contacts/${id}`,
        method: "DELETE",
      }),
      // Fix: Invalidate both the specific item and the list
      invalidatesTags: (result, error, id) => [
        { type: "Contact", id },
        { type: "Contact", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useAddContactMutation,
  useGetAllContactsQuery,
  useGetContactDetailsQuery,
  useDeleteContactMutation,
} = contactsApi;