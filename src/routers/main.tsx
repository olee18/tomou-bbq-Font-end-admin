import {Route, Routes} from "react-router-dom";
import Settings from "@views/system/settings";
import PageNotFound from "@views/system/404";
import AccountPage from "@views/account";
import CategoryPage from "@views/category";
import Dashboard from "@views/order";
import ShowEmployeePage from "@views/employee";
import TableCustomersPage from "@views/table_customer";
import Bill_historyPage from "@views/bill_history";
import RolePage from "@views/role";
import MenusPage from "@views/menus";
import All_orderPage from "@views/all_order";
import All_billsPage from "@views/all_bills";
import ProtectedRoute from "./ProtectedRoute";

const MainRouters = () => {
    return (
        <Routes>
            <Route path={'/dashboard'} element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
            <Route path={'/settings'} element={<ProtectedRoute><Settings/></ProtectedRoute>}/>
            <Route path={'/account'} element={<ProtectedRoute><AccountPage/></ProtectedRoute>}/>
            <Route path={'/table'} element={<ProtectedRoute><TableCustomersPage/></ProtectedRoute>}/>
            <Route path={'/category'} element={<ProtectedRoute><CategoryPage/></ProtectedRoute>}/>
            <Route path={'/show-menu'} element={<ProtectedRoute><MenusPage/></ProtectedRoute>}/>
            <Route path={'/show-employee'} element={<ProtectedRoute><ShowEmployeePage/></ProtectedRoute>}/>
            <Route path={'/show-role'} element={<ProtectedRoute><RolePage/></ProtectedRoute>}/>
            <Route path={'/bill-history'} element={<ProtectedRoute><Bill_historyPage/></ProtectedRoute>}/>
            <Route path={'/report-order'} element={<ProtectedRoute><All_orderPage/></ProtectedRoute>}/>
            <Route path={'/report-bills'} element={<ProtectedRoute><All_billsPage/></ProtectedRoute>}/>
            <Route path={'*'} element={<PageNotFound/>}/>
        </Routes>
    );
};

export default MainRouters;
