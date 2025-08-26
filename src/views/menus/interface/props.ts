import {BoxProps} from "@chakra-ui/react";
import {IMenusData} from "@views/menus/interface/model.ts";


export interface IMenusHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface IMenusPaginate extends BoxProps {
    name: string
    value: string
}


export interface IMenusTable extends BoxProps {
    header: IMenusHeaderTable[],
    data: IMenusData[]
}

export interface IMenusCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface IMenusUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IMenusData
}

export interface IMenusDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IMenusData

}

