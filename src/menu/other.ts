// Example menu data
import {MenuGroupItem} from "@models/menu.ts";
import {BsTable} from "react-icons/bs";

const OtherMenus = (): MenuGroupItem => {
    return {
        title: 'Table',
        type: 'slide-bar',
        permission: true,
        children: [
            {
                title: 'Table',
                type: 'un-collapse',
                permission: true,
                route: '/table',
                icon: BsTable,
                children: []
            },
            
        ],
    }
};
export default OtherMenus