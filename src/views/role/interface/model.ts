export interface dataRole {
    id: number,
    name: string
    permission: permissionData[]
    created_at: string
}


export interface headerItemRole {
    w: string
    align: string
    title: string
}

export interface headerRole {
    header: headerItemRole[],
    myPermission: string[],
    data: dataRole[]
    permission: permissionData[]
}


export interface permissionDataRoot {
    data: permissionData[]
    status: boolean
}

export interface permissionData {
    id: number
    name: string
    keyword: string
    sort: string
}
