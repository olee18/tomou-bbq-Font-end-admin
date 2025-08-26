import {MenuGroupItem} from "@models/menu.ts";
import {LuLayoutDashboard} from "react-icons/lu";

const DashboardMenu = (): MenuGroupItem => {
    return {
        title: 'Dashboard',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Dashboard',
                type: 'un-collapse',
                permission: true,
                route: '/dashboard',
                icon: LuLayoutDashboard,
                children: []
            },
        ],
    };
};

export default DashboardMenu;
