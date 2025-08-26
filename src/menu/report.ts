import {MenuGroupItem} from "@models/menu.ts";
import {TbReportSearch} from "react-icons/tb";

const TomouReportMenu = (): MenuGroupItem => {
    return {
        title: 'Report Tomou',
        type: "slide-bar",
        permission: true,
        children: [
            {
                title: 'Report',
                type: 'collapse',
                permission: true,
                route: '',
                icon: TbReportSearch,
                children: [
                    {
                        title: 'All-Order ',
                        permission: true,
                        route: '/report-order',
                        children: []
                    },
                    {
                        title: 'All-Drink',
                        permission: true,
                        route: '/report-bills',
                        children: []
                    },
                ]
            },

        ],
    };
};

export default TomouReportMenu;