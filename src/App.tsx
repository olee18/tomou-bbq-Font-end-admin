import {Route, Routes} from "react-router-dom";
import MainLayout from "@layouts/main";
import AuthLayout from "@layouts/auth";
import ServerErrorPage from "@views/system/server_error";
import Screen from "@views/system/screen";

const App = () => {
    return (
        <Routes>
            <Route path="*" element={<MainLayout/>}/>
            <Route path={'/'} element={<Screen/>}/>
            <Route path="/auth-sign-in" element={<AuthLayout/>}/>
            <Route path={'/server-error'} element={<ServerErrorPage/>}/>
        </Routes>
    )
}

export default App
