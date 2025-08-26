import {IconType} from "react-icons";

interface MenuActionItem {
    title: string;
    permission: boolean;
    route: string;
}

interface MenuCollapseItem {
    title: string;
    permission: boolean,
    route: string;
    children: MenuActionItem[];
}

export interface MenuListItem {
    title: string;
    type: "collapse" | "un-collapse";
    permission: boolean
    route: string;
    icon: IconType;
    children: MenuCollapseItem[];
}

export interface MenuGroupItem {
    title: string;
    type: "slide-bar" | "profile";
    permission: boolean;
    children: MenuListItem[];
}

export interface MenuActionProps {
    menu: MenuActionItem[];
}

export interface MenuItemsInterface {
    items: MenuGroupItem[];
}