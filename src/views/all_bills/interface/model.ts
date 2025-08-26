export interface IAll_billsRoot {
    data: IAll_billsData[]
    status: boolean
}

export interface IAll_billsData {
    id: number
    name: string
    quantity: number
    price: number
    total_price: number
    created_at: string
}


