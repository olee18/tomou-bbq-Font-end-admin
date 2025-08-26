import {IAll_billsData} from "@views/all_bills/interface/model.ts";
import {IAll_billsHeaderTable} from "@views/all_bills/interface/props.ts";

export const ItemAll_billsHeaderTable: IAll_billsHeaderTable[] = [
    {
        w: 'auto',
        align: 'left',
        title: 'Name',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Quantity',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Price',
    }, {
        w: 'auto',
        align: 'right',
        title: 'Total Price',
    },
    {
        w: '5px',
        align: 'right',
        title: 'Action',
    },
]


export const ItemAll_bills: IAll_billsData = {
    id: 0,
    name: "",
    quantity: 0,
    price: 0,
    total_price: 0,
    created_at: "",
};




