import {MenuGroupItem} from "@models/menu.ts";
import {MdEventNote} from "react-icons/md";

const BillHistoryMenu = (): MenuGroupItem => {
    // const checkPermission = usePermission()
    return {
        title: 'Report',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Bill',
                type: 'un-collapse',
                permission: true,
                route: '/bill-history',
                icon: MdEventNote,
                children: []
            },
        ],
    };
};

export default BillHistoryMenu;
