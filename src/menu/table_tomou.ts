import {MenuGroupItem} from "@models/menu.ts";
import {MdTableRestaurant} from "react-icons/md";

const TablesMenu = (): MenuGroupItem => {
    // const checkPermission = usePermission()
    return {
        title: 'Table',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Tables',
                type: 'un-collapse',
                permission: true,
                route: '/table',
                icon: MdTableRestaurant,
                children: []
            },
        ],
    };
};

export default TablesMenu;
