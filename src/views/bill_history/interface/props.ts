import {BoxProps, ResponsiveValue} from "@chakra-ui/react";
import {IBill_historyData} from "@views/bill_history/interface/model.ts";


export interface IBill_historyHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface IBill_historyPaginate extends BoxProps {
    name: string
    value: string
}


export interface IBill_historyTable extends BoxProps {
    header: IBill_historyHeaderTable[],
    data: IBill_historyData[]
}

export interface IBill_historyCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface IBill_historyUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IBill_historyData
}

export interface IBill_historyDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: IBill_historyData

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

