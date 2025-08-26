import {showwEmployeeTableInterface} from "@views/employee/interface/props.ts";
import {EmployeeData} from "@views/employee/interface/model.ts";

export const ShowEmployeeHeaderTableData: showwEmployeeTableInterface[] = [
    // {
    //     w: 'auto',
    //     align: 'left',
    //     title: ' ID',
    // },
    {
        w: 'auto',
        align: 'left',
        title: ' Name',
    },
    {
        w: 'auto',
        align: 'left',
        title: ' User Name ',
    },
    {
        w: 'auto',
        align: 'left',
        title: 'Role ',
    },

    {
        w: '5px',
        align: 'right',
        title: 'Access Status',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Login At',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Action',
    },
]

export const ItemEmployee: EmployeeData = {
    id: 0,
    name: "",
    created_at: "",
    updated_at: "",
};


export const UserField: {
    id: number;
    name: string;
    username: string;
    password: string;
    access_status: boolean;
    role: string;
    profile: string;
    login_at: string;
    created_at: string;
    updated_at: string
} = {
    id: 0,
    name: "",
    username: "",
    password: "",
    access_status: false,
    role: "",
    profile: "",
    login_at: "",
    created_at: "",
    updated_at: "",
};
