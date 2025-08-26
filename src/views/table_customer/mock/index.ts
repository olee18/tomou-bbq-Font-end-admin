import {TableCustomerHeaderTable} from "@views/table_customer/interface/props.ts";

export const ItemTableCustomerHeaderTable: TableCustomerHeaderTable[] = [
    // {
    //     w: '5px',
    //     align: 'left',
    //     title: 'ID',
    // },
    {
        w: '5px',
        align: 'center',
        title: 'Table Number',
    }, {
        w: '5px',
        align: 'left',
        title: 'Adults',
    }, {
        w: '5px',
        align: 'left',
        title: 'Children',
    }, {
        w: '5px',
        align: 'center',
        title: 'Total Customer',
    },

    {
        w: '5px',
        align: 'center',
        title: 'Status',
    },
    {
        w: '5px',
        align: 'right',
        title: 'created At',
    },
    {
        w: '5px',
        align: 'right',
        title: 'update At',
    },
    {
        w: '5px',
        align: 'right',
        title: 'Action',
    },
]

export const ItemTableCustomer = {
    id: 0,
    table_number: "",
    adults: 0,
    children: 0,
    status: true,
    total_customer: 0,
    created_at: "",
    updated_at: "",
};
