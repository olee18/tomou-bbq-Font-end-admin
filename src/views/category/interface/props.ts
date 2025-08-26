

import {BoxProps} from "@chakra-ui/react";
import {ICategoryData} from "@views/category/interface/model.ts";


export interface ICategoryHeaderTable extends BoxProps {
    w: string
    align: "left" | "center" | "right"
    title: string
}

export interface ICategoryPaginate extends BoxProps {
    name: string
    value: string
}


export interface ICategoryTable extends BoxProps {
    header: ICategoryHeaderTable[],
    data: ICategoryData[]
}

export interface ICategoryCreate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
}

export interface ICategoryUpdate extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data:ICategoryData
}

export interface ICategoryDelete extends BoxProps {
    isOpen: boolean;
    onClose: () => void;
    data: ICategoryData

}

