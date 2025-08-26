export interface ICategoryRoot {
    data: ICategoryData[]
    status: boolean
}

export interface ICategoryData {
    id: number
    name: string
    created_at: string
    updated_at: string
}
