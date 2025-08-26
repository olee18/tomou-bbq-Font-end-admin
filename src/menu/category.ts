import {MenuGroupItem} from "@models/menu.ts";
import {MdOutlineMenuBook} from "react-icons/md";

const CategoryMenu = (): MenuGroupItem => {
    // const checkPermission = usePermission()
    return {
        title: 'Category',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Category',
                type: 'un-collapse',
                permission: true,
                route: '/category',
                icon: MdOutlineMenuBook,
                children: []
            },
        ],
    };
};

export default CategoryMenu;
