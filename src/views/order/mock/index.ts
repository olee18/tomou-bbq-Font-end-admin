import {IOrderHeaderTable} from "@views/order/interface/props.ts";
import {IOrderData, OrderItem} from "@views/order/interface/model.ts";
import {
    IoFishOutline,
    IoPizzaOutline,
    IoRestaurantSharp,
    IoTimerOutline,
    IoWaterOutline,
    IoWineSharp
} from "react-icons/io5";

export const ItemOrderHeaderTable: IOrderHeaderTable[] = [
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

    {
        w: 'auto',
        align: 'right',
        title: 'order Status',
    },
    {
        w: 'auto',
        align: 'right',
        title: 'Action',
    },
]


export const ItemOrder: IOrderData = {
    id: 0,
    customer_id: 0,
    order_status: "",
    table_number: "",
    created_at: "",
    order_items: [],
};

export const getDashboardCards = (orders: IOrderData[]) => {
    const totalTables = new Set(orders.map(order => order.table_number)).size;

    const totalPending = orders.filter(
        order => order.order_status?.trim().toUpperCase() === "PENDING"
    ).length;

    const categoryCount: Record<string, number> = {};

    orders.forEach(order => {
        order.order_items.forEach((item: OrderItem) => {
            const category = item.category_name?.trim(); // ลบช่องว่าง
            if (category && ["Food", "Drink", "Seafood", "Sauce"].includes(category)) {
                categoryCount[category] = (categoryCount[category] || 0) + 1;
            }
        });
    });

    return [
        {label: "Table Count", icon: IoRestaurantSharp, value: totalTables},
        {label: "Pending Orders", icon: IoTimerOutline, value: totalPending},
        {label: "Food Orders", icon: IoPizzaOutline, value: categoryCount["Food"] ?? 0},
        {label: "Drink Orders", icon: IoWineSharp, value: categoryCount["Drink"] ?? 0},
        {label: "Seafood Orders", icon: IoFishOutline, value: categoryCount["Seafood"] ?? 0},
        {label: "Sauce Orders", icon: IoWaterOutline, value: categoryCount["Sauce"] ?? 0},
    ];
};

