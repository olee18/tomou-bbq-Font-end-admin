import {IconType} from "react-icons";

export interface MenuProfile {
    title: String,
    route: string,
    icon: IconType
}

export interface MenuProfileGroup {
    title: String,
    children: MenuProfile[]
}