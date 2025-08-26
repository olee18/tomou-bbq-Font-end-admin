export interface Root {
    data: IMenusData[]
    status: boolean
}

export interface IMenusData {
    id: number
    category_id: number
    name: string
    image: string
    price: number
    status: boolean
    created_at: string
    updated_at: string
    category_name: string
}


