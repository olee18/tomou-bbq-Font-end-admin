export interface IOrderRoot {
    data: IOrderData[]
    status: boolean
}

export interface IOrderData {
    id: number
    customer_id: number
    order_status: string
    table_number: string
    created_at: string
    order_items: OrderItem[]
}

export interface OrderItem {
    id: number
    menu_id: number
    name: string
    image: string
    category_id: number
    price: number
    quantity: number
    category_name: string
}