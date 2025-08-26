import {ICategoryData} from "@views/category/interface/model.ts";
import {ICategoryHeaderTable} from "@views/category/interface/props.ts";

export const ItemCategoryHeaderTable: ICategoryHeaderTable[] = [
    // {
    //     w: 'auto',
    //     align: 'left',
    //     title: 'ID',
    // },
    {
        w: 'auto',
        align: 'left',
        title: 'Name',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'created At',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'updated At',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Action',
    },
]

export const ItemCategory: ICategoryData = {
    id: 0,
    name: "",
    created_at: "",
    updated_at: "",
};


