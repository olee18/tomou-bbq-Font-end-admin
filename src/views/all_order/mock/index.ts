import {IAll_orderHeaderTable} from "@views/all_order/interface/props.ts";
import {IAll_orderData} from "@views/all_order/interface/model.ts";

export const ItemAll_orderHeaderTable: IAll_orderHeaderTable[] = [
    // {
    //     w: 'auto',
    //     align: 'left',
    //     title: 'ID',
    // },
    {
        w: 'auto',
        align: 'left',
        title: 'Table Number',
    },

    {
        w: 'auto',
        align: 'center',
        title: ' ',
    },
    //
    // {
    //     w: 'auto',
    //     align: 'right',
    //     title: 'order Status',
    // },
    // {
    //     w: 'auto',
    //     align: 'right',
    //     title: 'Action',
    // },
]


export const ItemAll_order: IAll_orderData = {
    id: 0,
    customer_id: 0,
    order_status: "",
    table_number: "",
    created_at: "",
    order_items: [],
};




