import {MenuGroupItem} from "@models/menu.ts";
import {MdOutlineMenuBook} from "react-icons/md";

const MenuTomouMenu = (): MenuGroupItem => {
    return {
        title: 'Menu Group',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Menu',
                type: 'un-collapse',
                permission: true,
                route: '/show-menu',
                icon: MdOutlineMenuBook,
                children: []
            },
        ],
    };
};

export default MenuTomouMenu;
