import {IMenusData} from "@views/menus/interface/model.ts";
import {IMenusHeaderTable} from "@views/menus/interface/props.ts";

export const ItemMenusHeaderTable: IMenusHeaderTable[] = [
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
        align: 'left',
        title: 'Category ID',
    }, {
        w: 'auto',
        align: 'left',
        title: 'Type',
    },
    {
        w: 'auto',
        align: 'left',
        title: 'Image',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Price',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Menu Status',
    },
    // {
    //     w: 'auto',
    //     align: 'right',
    //     title: 'created At',
    // },
    {
        w: 'auto',
        align: 'right',
        title: 'updated At',
    },
    {
        w: '5px',
        align: 'right',
        title: 'Action',
    },
]

export const ItemMenuS: IMenusData = {
    id: 0,
    category_id: 0,
    name: "",
    image: "",
    price: 0,
    status: true,
    created_at: "",
    updated_at: "",
    category_name: "",
};


