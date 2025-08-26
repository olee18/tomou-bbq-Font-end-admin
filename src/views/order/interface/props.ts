import {BoxProps} from "@chakra-ui/react";
import {IOrderData} from "@views/order/interface/model.ts";


export interface IOrderHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface IOrderPaginate extends BoxProps {
    name: string
    value: string
}


export interface IOrderTable extends BoxProps {
    header: IOrderHeaderTable[],
    data: IOrderData[]
}

export interface IOrderCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface IOrderUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IOrderData
}

export interface IOrderDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IOrderData

}

export interface IOrderUpdates extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IOrderData

}

