import {IBill_historyHeaderTable} from "@views/bill_history/interface/props.ts";
import {IBill_historyData} from "@views/bill_history/interface/model.ts";

export const ItemBill_historyHeaderTable: IBill_historyHeaderTable[] = [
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
        w: '5px',
        align: 'right',
        title: 'Adults',
    },
    {
        w: '5px',
        align: 'right',
        title: 'Children',
    }, {
        w: '5px',
        align: 'right',
        title: 'Total Customer',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Total Amount',
    },
    {
        w: 'auto',
        align: 'center',
        title: 'Bill_status',
    },
    {
        w: 'auto',
        align: 'right',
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
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Total Price',
    },

    {
        w: 'auto',
        align: 'right',
        title: 'All Total Amount',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Date Time',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Action',
    },
]


export const ItemBill_history: IBill_historyData = {
    id: 0,
    customer_id: 0,
    table_number: "",
    order_id: 0,
    total_amount: 0,
    total_customer: 0,
    adults: 0,
    children: 0,
    date: "",
    created_at: "",
    updated_at: "",
    items: [],
    bill_status: true,
    total_combined_amount: 0,
};


