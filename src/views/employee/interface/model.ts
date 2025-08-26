export interface show_Employee_InterfaceRes {
    id: number
    name: string
    username: string
    password: string
    access_status: boolean
    role: string
    role_name: number
    profile: string
    login_at: string
    created_at: string
    updated_at: string

}

export interface EmployeeRoot {
    data: EmployeeData[]
    status: boolean
}

export interface EmployeeData {
    id: number
    name: string
    created_at: string
    updated_at: string
}


