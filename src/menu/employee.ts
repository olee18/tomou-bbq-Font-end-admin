import {MenuGroupItem} from "@models/menu.ts";
import {CgUserList} from "react-icons/cg";

const EmployeeMenu = (): MenuGroupItem => {
    return {
        title: 'Menu',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Account',
                type: 'collapse',
                permission: true,
                route: '',
                icon: CgUserList,
                children: [
                    {
                        title: 'Role ',
                        permission: true,
                        route: '/show-role',
                        children: []
                    },
                    {
                        title: 'Employee',
                        permission: true,
                        route: '/show-employee',
                        children: []
                    },

                ]
            },

        ],
    };
};

export default EmployeeMenu;