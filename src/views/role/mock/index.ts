import {dataRole, headerItemRole} from "@views/role/interface/model.ts";

export const headerItemsRole: headerItemRole[] = [
    // {
    //     w: '5px',
    //     align: 'left',
    //     title: 'ID',
    // },
    {
        w: '5px',
        align: 'left',
        title: 'Name',
    },
    {
        w: '5px',
        align: 'right',
        title: 'created At',
    },
    {
        w: '5px',
        align: 'right',
        title: 'Action',
    },
]


export const dataFieldRole: dataRole = {
    id: 0,
    name: "",
    permission: [
        {
            id: 0,
            name: "",
            keyword: "",
            sort: "",
        }
    ],
    created_at: "",
};
export const dataFieldUpdate = {
    name: "",
};
