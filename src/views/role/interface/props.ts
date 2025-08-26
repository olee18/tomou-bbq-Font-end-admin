import {BoxProps} from "@chakra-ui/react";
import {dataRole, permissionData} from "@views/role/interface/model.ts";

export interface DrawerRoleCreateProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    permission: permissionData[]
}

export interface DrawerRoleUpdateProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: dataRole
    permission: permissionData[]
}

export interface updateRoleProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    dataRole: dataRole;
}

export interface deleteRoleProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    dataRole: dataRole;
}
