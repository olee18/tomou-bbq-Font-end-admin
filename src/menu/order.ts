import {MenuGroupItem} from "@models/menu.ts";
import {FaKitchenSet} from "react-icons/fa6";

const TOmouOrderMenu = (): MenuGroupItem => {
    // const checkPermission = usePermission()
    return {
        title: 'Kitchen',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Kitchen',
                type: 'un-collapse',
                permission: true,
                route: '/kitchen',
                icon: FaKitchenSet,
                children: []
            },
        ],
    };
};

export default TOmouOrderMenu;
