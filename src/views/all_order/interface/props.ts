

import {BoxProps} from "@chakra-ui/react";
import {IAll_orderData} from "@views/all_order/interface/model.ts";


export interface IAll_orderHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface IAll_orderPaginate extends BoxProps {
    name: string
    value: string
}


export interface IAll_orderTable extends BoxProps {
    header: IAll_orderHeaderTable[],
    data: IAll_orderData[]
}

export interface IAll_orderCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface IAll_orderUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data:IAll_orderData
}

export interface IAll_orderDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IAll_orderData

}

