import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import environment from "@environment/environment.ts";
import {GetCookie} from "src/utils/function/set_cookie.ts";

export const permissionApi = createApi({
    reducerPath: "permission",
    tagTypes: ["permission"],
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:9966/web/",


        prepareHeaders: (headers) => {
            const token = GetCookie(environment.VITE_WEB_HEADER_NAME);
            if (token) headers.set(environment.VITE_WEB_HEADER, `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getPermission: builder.query({
            query: (body) => ({
                url: `auth/permission-get`,
                method: 'POST',
                body: body,
            }),
            providesTags: ['permission'],
        }),
    }),
});
export const {useGetPermissionQuery} = permissionApi;