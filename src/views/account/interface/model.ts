export interface modelGetInfosData {
    id: number
    name: string
    username: string
    access_status: boolean
    role: modelGetInfosRole
    created_at: string
    old_password: string
    new_password: string
    confirm_password: string
}

export interface modelGetInfosRole {
    name: string
    permission: string[]
}
