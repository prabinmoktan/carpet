import { baseApiSlice } from "@/app/axios/baseApiConfig";
import {
  GetOrdersParams,
  GetOrdersResponse,
  IOrder,
  UpdateOrderStatusPayload,
} from "../../AdminType";

const orderApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<GetOrdersResponse, GetOrdersParams>({
      query: ({ page = 1, limit = 10, status = "all", q = "", sort = "-createdAt" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (status !== "all") params.append("status", status);
        if (q) params.append("q", q);
        if (sort) params.append("sort", sort);

        return {
          url: `/admin/orders?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: (result) =>
        result?.orders
          ? [
              ...result.orders.map(({ _id }) => ({ type: "Orders" as const, id: _id })),
              { type: "Orders", id: "LIST" },
            ]
          : [{ type: "Orders", id: "LIST" }],
    }),

    getOrderById: builder.query<{ success: boolean; order: IOrder }, string>({
      query: (id) => ({
        url: `/admin/orders/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Orders", id }],
    }),

    updateOrderStatus: builder.mutation<
      { success: boolean; message: string; order: IOrder },
      { id: string; payload: UpdateOrderStatusPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/orders/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Orders", id },
        { type: "Orders", id: "LIST" },
      ],
    }),

    deleteOrder: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/admin/orders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Orders", id: "LIST" }],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useDeleteOrderMutation,
} = orderApi;