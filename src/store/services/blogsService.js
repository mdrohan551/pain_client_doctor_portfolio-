import { api } from "./api";

export const blogsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllBlogs: build.query({
      query: (params) => ({
        url: "/blogs",
        params,
      }),
      // Provides tags for the entire list and each individual blog item
      providesTags: (result) =>
        result?.data // Assuming your API returns data in a 'data' property
          ? [
              ...result.data.map(({ id }) => ({ type: "Blog", id })),
              { type: "Blog", id: "LIST" },
            ]
          : [{ type: "Blog", id: "LIST" }],
    }),

    getBlogDetails: build.query({
      query: (id) => `/blogs/${id}`,
      // Provides a specific tag for this blog ID
      providesTags: (result, error, id) => [{ type: "Blog", id }],
    }),

    addBlog: build.mutation({
      query: (body) => ({
        url: "/blogs",
        method: "POST",
        body,
      }),
      // Invalidates the list so the new blog appears immediately
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),

    updateBlog: build.mutation({
      query: ({ id, formData }) => ({
        url: `/blogs/${id}`,
        method: "PUT",
        body: formData,
      }),
      // Invalidates the specific blog and the list to reflect changes
      invalidatesTags: (result, error, { id }) => [
        { type: "Blog", id },
        { type: "Blog", id: "LIST" },
      ],
    }),

    deleteBlog: build.mutation({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "DELETE",
      }),
      // Removes the blog from cache and refreshes the list
      invalidatesTags: (result, error, id) => [
        { type: "Blog", id },
        { type: "Blog", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllBlogsQuery,
  useGetBlogDetailsQuery,
  useAddBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
} = blogsApi;