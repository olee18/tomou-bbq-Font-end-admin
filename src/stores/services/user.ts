import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import environment from "@environment/environment.ts";
import {GetCookie} from "src/utils/function/set_cookie.ts";

export const userAPI = createApi({
    reducerPath: "user",
    tagTypes: ["User", "Menu", "Category", "Order", "Customer", "Bill"],
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:9966/web/",
        prepareHeaders: (headers) => {
            const token = GetCookie(environment.VITE_WEB_HEADER_NAME);
            if (token) headers.set(environment.VITE_WEB_HEADER, `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getUser: builder.query({
            query: (body) => ({
                url: `auth/user-get`,
                method: 'POST',
                body,
            }),
            providesTags: ['User'],
        }),
        createUser: builder.mutation({
            query: (body) => ({
                url: `auth/user-create`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['User'],
        }),
        updateUser: builder.mutation({
            query: (body) => ({
                url: `auth/user-update`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['User'],
        }),
        deleteUser: builder.mutation({
            query: (body) => ({
                url: `auth/user-delete`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['User'],
        }),
        deleteorderItems: builder.mutation({
            query: (body) => ({
                url: `delete-order-item`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Order'],
        }),
        getTableCustomer: builder.query({
            query: (body) => ({
                url: `auth/customer-get`,
                method: 'POST',
                body,
            }),
            providesTags: ['Customer'],
        }),
        getTableCategory: builder.query({
            query: (body) => ({
                url: `auth/category-get`,
                method: 'POST',
                body,
            }),
            providesTags: ['Category'],
        }),
        getBillHistory: builder.query({
            query: (body) => ({
                url: `get-bill-history`,
                method: 'POST',
                body,
            }),
            providesTags: ['Bill'],
        }),
        getOrderAll: builder.query({
            query: (body) => ({
                url: `report-order-all`,
                method: 'POST',
                body,
            }),
            providesTags: ['Order'],
        }),
        getOrder: builder.query({
            query: (body) => ({
                url: `auth/order-get`,
                method: 'POST',
                body,
            }),
            providesTags: ['Order'],
        }),
        updateOrder: builder.mutation({
            query: (body) => ({
                url: `auth/order-update`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Order'],
        }),
        updateMenu: builder.mutation({
            query: (formData) => ({
                url: `auth/menu-update`,
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['Menu'],
        }),
        getAllBills: builder.query({
            query: (body) => ({
                url: `report-bill`,
                method: 'POST',
                body,
            }),
            providesTags: ['Bill'],
        }),
        getMenus: builder.query({
            query: (body) => ({
                url: `auth/menu-get`,
                method: 'POST',
                body,
            }),
            providesTags: ['Menu'],
        }),
        deleteMenus: builder.mutation({
            query: (body) => ({
                url: `auth/menu-delete`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Menu'],
        }),
        deleteTablecustomer: builder.mutation({
            query: (body) => ({
                url: `auth/customer-delete`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Customer'],
        }),
        deleteBillHistory: builder.mutation({
            query: (body) => ({
                url: `/bills-delete`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Bill'],
        }),
        deleteCategory: builder.mutation({
            query: (body) => ({
                url: `auth/category-delete`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Category'],
        }),
        createCategory: builder.mutation({
            query: (body) => ({
                url: `auth/category-create`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Category'],
        }),
        createMenu: builder.mutation({
            query: (body) => ({
                url: `auth/menu-create`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Menu'],
        }),
        updateTableCustomer: builder.mutation({
            query: (body) => ({
                url: `auth/customer-update`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Customer'],
        }),
        UpdateCategory: builder.mutation({
            query: (body) => ({
                url: `auth/category-update`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Category'],
        }),
        UpdateOrders: builder.mutation({
            query: (body) => ({
                url: `auth/order-update`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Order'],
        }),
        UpdateBillHistory: builder.mutation({
            query: (body) => ({
                url: `update-bills`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Bill'],
        }),
        DeleteBillsItem: builder.mutation({
            query: (body) => ({
                url: `delete-bill-item`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Bill'],
        }),
    }),
});

export const {
    useGetUserQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useGetTableCustomerQuery,
    useGetTableCategoryQuery,
    useGetBillHistoryQuery,
    useGetOrderQuery,
    useDeleteUserMutation,
    useGetMenusQuery,
    useDeleteMenusMutation,
    useDeleteTablecustomerMutation,
    useUpdateOrderMutation,
    useCreateCategoryMutation,
    useDeleteBillHistoryMutation,
    useDeleteCategoryMutation,
    useCreateMenuMutation,
    useUpdateMenuMutation,
    useUpdateCategoryMutation,
    useUpdateTableCustomerMutation,
    useUpdateOrdersMutation,
    useGetOrderAllQuery,
    useDeleteorderItemsMutation,
    useGetAllBillsQuery,
    useDeleteBillsItemMutation,
    useUpdateBillHistoryMutation,
} = userAPI;
