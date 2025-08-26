// authApi.ts
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import environment from "@environment/environment.ts";
import {GetCookie} from "@utils/function/set_cookie.ts";

export const authApi = createApi({
    reducerPath: "auth",
    tagTypes: ["auth"],
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:9966/web/",
        prepareHeaders: (headers) => {
            const token = GetCookie(environment.VITE_WEB_HEADER_NAME);
            if (token) headers.set(environment.VITE_WEB_HEADER, `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (builder) => ({
        signIn: builder.mutation({
            query: (body) => ({
                url: `sign-in`,
                method: "POST",
                body,
            }),
        }),
        infos: builder.query({
            query: () => ({
                url: `infos-get`,
                method: "POST",
            }),
            providesTags: ["auth"],
        }),
        profileUpdate: builder.mutation({
            query: (body) => ({
                url: `profile-update`,
                method: "POST",
                body,
            }),
        }),
        changePassword: builder.mutation({
            query: (body) => ({
                url: `password-change`,
                method: "POST",
                body,
            }),
        }),
        signOut: builder.mutation({
            query: () => ({
                url: `sign-out`,
                method: "POST",
            }),
        }),
    }),
});

export const {
    useSignInMutation,
    useInfosQuery,
    useProfileUpdateMutation,
    useChangePasswordMutation,
    useSignOutMutation,
} = authApi;
