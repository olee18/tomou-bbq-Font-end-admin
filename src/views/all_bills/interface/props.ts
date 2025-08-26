

import {BoxProps} from "@chakra-ui/react";
import {IAll_billsData} from "@views/all_bills/interface/model.ts";


export interface IAll_billsHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface IAll_billsPaginate extends BoxProps {
    name: string
    value: string
}


export interface IAll_billsTable extends BoxProps {
    header: IAll_billsHeaderTable[],
    data: IAll_billsData[]
}

export interface IAll_billsCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface IAll_billsUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data:IAll_billsData
}

export interface IAll_billsDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IAll_billsData

}

