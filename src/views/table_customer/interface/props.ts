import {TableCustomerDataRes} from "@views/table_customer/interface/model.ts";
import {BoxProps} from "@chakra-ui/react";

export interface TableCustomerHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface TableCustomerPaginate extends BoxProps {
    name: string
    value: string
}


export interface TableCustomerTable extends BoxProps {
    header: TableCustomerHeaderTable[],
    data: TableCustomerDataRes[]
}

export interface TableCustomerCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: TableCustomerDataRes

}

export interface TableCustomerUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: TableCustomerDataRes
}

export interface TableCustomerDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: TableCustomerDataRes

}

