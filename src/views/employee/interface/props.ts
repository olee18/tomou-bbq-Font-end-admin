import {BoxProps} from "@chakra-ui/react";
import {show_Employee_InterfaceRes} from "@views/employee/interface/model.ts";


export interface showwEmployeeTableInterface extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}


export interface showEmployeeTableHeaderInterface extends BoxProps {
    header: showwEmployeeTableInterface[],
    data: show_Employee_InterfaceRes[]
}

export interface deleteUserProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    dataUser: show_Employee_InterfaceRes;
}

export interface UsersDrawerCreateProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    dataUsers: show_Employee_InterfaceRes[]
}

export interface UserDrawerUpdateProps extends BoxProps {
    isOpen: boolean;
    roleData: show_Employee_InterfaceRes[]
    onClose: () => void;
    dataUsers: show_Employee_InterfaceRes;
}