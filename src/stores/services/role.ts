import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import environment from "@environment/environment.ts";
import {GetCookie} from "src/utils/function/set_cookie.ts";

export const roleAPi = createApi({
    reducerPath: "role",
    tagTypes: ["role"],
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:9966/web/",

        prepareHeaders: (headers) => {
            const token = GetCookie(environment.VITE_WEB_HEADER_NAME);
            if (token) headers.set(environment.VITE_WEB_HEADER, `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getRole: builder.query({
            query: (body) => ({
                url: `auth/role-get`,
                method: 'POST',
                body: body,
            }),
            providesTags: ['role'],
        }),
        createRole: builder.mutation({
            query: (body) => ({
                url: `auth/role-create`,
                method: 'POST',
                body: body,
            }),
            invalidatesTags: ['role'],
        }),
        updateRole: builder.mutation({
            query: (body) => ({
                url: `auth/role-update`,
                method: 'POST',
                body: body,
            }),
            invalidatesTags: ['role'],
        }),
        deleteRole: builder.mutation({
            query: (body) => ({
                url: `auth/role-delete`,
                method: 'POST',
                body: body,
            }),
            invalidatesTags: ['role'],
        }),
    }),
});
export const {
    useGetRoleQuery,
    useCreateRoleMutation,
    useUpdateRoleMutation,
    useDeleteRoleMutation
} = roleAPi;