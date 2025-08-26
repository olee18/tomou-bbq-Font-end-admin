import DashboardMenu from "./dashboard.ts";
import {MenuItemsInterface} from "@models/menu.ts";
import MenuProfile from "@menu/meni_profile.ts";
import CategoryMenu from "@menu/category.ts";
import EmployeeMenu from "@menu/employee.ts";
import BillHistoryMenu from "@menu/bill.ts";
import TablesMenu from "@menu/table_tomou.ts";
import MenuTomouMenu from "@menu/menu.ts";
import TomouReportMenu from "@menu/report.ts";
import QrCodePage from "@menu/qrcode.ts";

const MenuItems = (): MenuItemsInterface => {
    return {
        items: [
            DashboardMenu(),
            // TOmouOrderMenu(),
            TablesMenu(),
            MenuProfile(),
            CategoryMenu(),
            MenuTomouMenu(),
            BillHistoryMenu(),
            TomouReportMenu(),
            EmployeeMenu(),
            QrCodePage(),
        ]
    };
};

export default MenuItems;
