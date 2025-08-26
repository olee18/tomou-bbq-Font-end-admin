import {createSlice, PayloadAction} from "@reduxjs/toolkit";

// Define the Role interface
export interface Role {
    name: string;
    permission: string[];
}

// Define the permissionData interface
export interface PermissionData {
    id: number;
    name: string;
    username: string;
    access_status: boolean;
    role: Role;
    created_at: string;
}

export interface InfosState {
    infos: PermissionData | null; // Initialize as null or a default value if available
}

const initialState: InfosState = {
    infos: null, // Start with null or use a default permissionData value
};

// Create the slice
export const infosState = createSlice({
    name: "infos",
    initialState,
    reducers: {
        set_infos: (state, action: PayloadAction<PermissionData>) => {
            state.infos = action.payload;
        },
    },
});

// Export the actions
export const {set_infos} = infosState.actions;

// Export the reducer
export default infosState.reducer;
