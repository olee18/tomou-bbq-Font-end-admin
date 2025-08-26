import {BoxProps} from "@chakra-ui/react";
import {ReactNode} from "react";

export interface AuthCardProps extends BoxProps {
    title: string;
    subtitle: string;
    children: ReactNode;
    onClick: () => void;
    isLoading: boolean;
    textLoading: string;
}

export interface SignResponseError {
    error: string;
    status: boolean;
}

export const dataSignInField = {
    username: "",
    password: "",
};

export interface AuthSuccessResponse {
    status: boolean;
    token: string;
    user: User;
}

export interface User {
    name: string;
    username: string;
}
