// Example menu data
import {MenuGroupItem} from "@models/menu.ts";
import {FiSettings} from "react-icons/fi";

const MenuProfile = (): MenuGroupItem => {
    return {
        title: 'Profile',
        type: 'profile',
        permission: true,
        children: [
            // {
            //     title: 'Account',
            //     type: 'un-collapse',
            //     permission: true,
            //     route: '/account',
            //     icon: MdOutlineManageAccounts,
            //     children: []
            // },
            {
                title: 'Settings',
                type: 'un-collapse',
                permission: true,
                route: '/settings',
                icon: FiSettings,
                children: []
            }
        ],
    }
};
export default MenuProfile