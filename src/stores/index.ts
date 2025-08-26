import {configureStore} from "@reduxjs/toolkit";

import roundedReducer from "@stores/feature/rounded.ts";
import infosReducer from "@stores/feature/permission.ts"
import {roleAPi} from "@stores/services/role.ts";
import {permissionApi} from "@stores/services/permissions.ts";
import {userAPI} from "@stores/services/user.ts";
import {authApi} from "@stores/services/auth.ts";

export const store = configureStore({
    reducer: {
        rounded: roundedReducer,
        infos: infosReducer,
        [authApi.reducerPath]: authApi.reducer,
        [roleAPi.reducerPath]: roleAPi.reducer,
        [permissionApi.reducerPath]: permissionApi.reducer,
        [userAPI.reducerPath]: userAPI.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat([
            // apiLogger,
            userAPI.middleware,
            roleAPi.middleware,
            permissionApi.middleware,
            userAPI.middleware,
        ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
