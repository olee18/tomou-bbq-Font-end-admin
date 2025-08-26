import {BoxProps, FlexProps, ResponsiveValue} from "@chakra-ui/react";
import {ReactNode} from "react";
import {IconType} from "react-icons";

export interface SidebarProps extends BoxProps {
    onClose: () => void
}

export interface NavbarProps extends FlexProps {
    onOpen: () => void
}


export interface DrawerCreateProps extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    // balance: number;
}

// export const IMAGE_BASE_URL = "http://192.168.10.233:9966/image/";
export const IMAGE_BASE_URL = "http://localhost:9966/image/";
// export const IMAGE_BASE_URL = " http://192.168.1.76:9966/image/";
// export const IMAGE_BASE_URL = "http://127.0.0.1:9966/image/";


export interface DeleteProps extends BoxProps {
    text: string;
    name: string;
    isOpen: boolean;
    onClose: () => void;
    onClick: () => void;
    isLoading: boolean;
    textLoading: string
}

export interface UpdateStatusProps extends BoxProps {
    text: string;
    name: string;
    isOpen: boolean;
    onClose: () => void;
    onClick: () => void;
    isLoading: boolean;
    textLoading: string
}

export interface RequestModalProps extends BoxProps {
    text: string;
    name: string;
    isOpen: boolean;
    onClose: () => void;
    onClick: () => void;
    isLoading: boolean;
    textLoading: string
}

export interface ResponseModalProps extends BoxProps {
    name: string;
    username: string;
    password: string;
    isOpen: boolean;
    onClose: () => void;
}

export interface MenuAction {
    title: string;
    icon: IconType;
    isLoading?: boolean;
    onClick: () => void;
    permission: boolean,
}

export interface CardLayoutProps extends BoxProps {
    children: ReactNode;
}

export interface CardHeaderProps extends BoxProps {
    label: string,
    title: string,
    menu: MenuAction[],
}

export interface onClickProps extends BoxProps {
    onClick: () => void;
}

export interface onClickApproveProps extends BoxProps {
    onClick: () => void;
    text: string;
    isDisable: boolean;
}

export interface paginateButtonProp extends BoxProps {
    disable: boolean;
    loading: boolean;
    onClick: () => void;
}

export interface onClickCustomButtonProps extends BoxProps {
    label: String;
    isLoading: boolean;
    labelLoading: String;
    tooltip: String;
    onClick: () => void;
}

export interface onClickPreviousProps extends BoxProps {
    disable: boolean
    onClick: () => void;
}

export interface onClickNextProps extends BoxProps {
    disable: boolean
    onClick: () => void;
}

export interface tagsProps extends BoxProps {
    w: string,
    align: string;
    children: ReactNode;
}


export interface MenuSectionProps extends BoxProps {
    h: number;
    label: string;
    icon: IconType;
    menu: MenuAction[];
}

export interface MenuSectionChildrenProps extends BoxProps {
    h: number;
    tooltip: string;
    icon: IconType;
    children: ReactNode
}

export interface MenuSectionItemProps extends BoxProps {
    text: string;
    icon: IconType;
    onClick: () => void
}


export interface MenuActionProps extends BoxProps {
    handleCreate: () => void;
    handleExport: () => void;
}


export const textAlignMap: {
    [key: string]: ResponsiveValue<CanvasTextAlign>
} = {
    left: 'left',
    right: 'right',
};

export interface paginateInterfaceData {
    name: string;
    value: string;
}

export interface limitPageInterfaceProp {
    value: number;
    data: paginateInterfaceData[];
    onClick: (value: string) => void;
}
