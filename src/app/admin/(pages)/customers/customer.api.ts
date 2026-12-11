import { baseApiSlice } from "@/app/axios/baseApiConfig";
import {
  GetCustomersParams,
  GetCustomersResponse,
  ICustomer,
} from "../../AdminType";

const customerApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCustomers: builder.query<GetCustomersResponse, GetCustomersParams>({
      query: ({ page = 1, limit = 10, q = "", sort = "-createdAt" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (q) params.append("q", q);
        if (sort) params.append("sort", sort);

        return {
          url: `/admin/customers?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: (result) =>
        result?.customers
          ? [
              ...result.customers.map(({ _id }) => ({ type: "Customers" as const, id: _id })),
              { type: "Customers", id: "LIST" },
            ]
          : [{ type: "Customers", id: "LIST" }],
    }),

    getCustomerById: builder.query<{ success: boolean; customer: ICustomer }, string>({
      query: (id) => ({
        url: `/admin/customers/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Customers", id }],
    }),

    deleteCustomer: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/admin/customers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Customers", id: "LIST" }],
    }),

    updateCustomerRole: builder.mutation<
      { success: boolean; message: string; customer: ICustomer },
      { id: string; role: "admin" | "moderator" | "user" }
    >({
      query: ({ id, role }) => ({
        url: `/admin/customers/${id}/role`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Customers", id },
        { type: "Customers", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetCustomersQuery,
  useGetCustomerByIdQuery,
  useDeleteCustomerMutation,
  useUpdateCustomerRoleMutation,
} = customerApi;