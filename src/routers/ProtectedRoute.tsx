// src/components/ProtectedRoute.tsx

import {ReactNode, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {GetCookie} from "@utils/function/set_cookie.ts";
import environment from "@environment/environment.ts";

const ProtectedRoute = ({children}: { children: ReactNode }) => {
    const navigate = useNavigate();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const cookieKey = environment.VITE_WEB_HEADER_NAME || "access_token";
        const token = GetCookie(cookieKey);

        if (!token) {
            navigate("/auth-sign-in", {replace: true});
        } else {
            setIsChecking(false);
        }
    }, []);

    if (isChecking) return null; // หรือ spinner ก็ได้

    return <>{children}</>;
};

export default ProtectedRoute;
