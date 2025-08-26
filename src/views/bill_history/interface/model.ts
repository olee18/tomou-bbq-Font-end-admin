export interface IBill_historyRoot {
    data: IBill_historyData[]
    status: boolean
}

export interface IBill_historyData {
    id: number
    customer_id: number
    table_number: string
    order_id: number
    total_amount: number
    total_customer: number
    adults: number
    children: number
    date: string
    created_at: string
    updated_at: string
    items: ItemBillData[]
    bill_status: boolean
    total_combined_amount: number
}

export interface ItemBillData {
    name: string
    quantity: number
    price: number
    total_price: number
}
