export interface IAll_orderRoot {
    data: IAll_orderData[]
    status: boolean
}

export interface IAll_orderData {
    id: number
    customer_id: number
    order_status: string
    table_number: string
    created_at: string
    order_items: OrderItemAll[]
}

export interface OrderItemAll {
    id: number
    customer_id: number
    table_number: string
    menu_id: number
    name: string
    image: string
    category_id: number
    price: number
    quantity: number
    category_name: string
}


