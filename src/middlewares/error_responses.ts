import {CreateToastFnReturn} from "@chakra-ui/react";
import {toastError} from "@utils/constant/toasts";
import {RemoveCookie} from "@utils/function/set_cookie.ts";
import environment from "@environment/environment.ts";
import {NavigateFunction} from "react-router-dom";

interface Response {
    toast: CreateToastFnReturn,
    navigation: NavigateFunction;
    response: any;
}

export const error_responses = ({toast, navigation, response}: Response) => {
    switch (response) {
        case undefined:
            break;
        default:
            switch (response?.status) {
                case 401:
                    window.location.reload();
                    RemoveCookie(environment.VITE_WEB_HEADER_NAME)
                    navigation("/auth-sign-in");
                    break;
                case 500:
                    window.location.reload();
                    RemoveCookie(environment.VITE_WEB_HEADER_NAME)
                    navigation("/server-error");
                    break;
                case 404:
                    toastError({
                        toast: toast,
                        des: "api not found"
                    })
                    break;
                default:
                    toastError({
                        toast: toast,
                        des: response?.data?.error
                    })
                    break;
            }
    }
    return;
};
