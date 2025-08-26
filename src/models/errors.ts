export interface ErrorResponse {
    status: number
    error: string,
    data: ErrorData
}

interface ErrorData {
    status: boolean
    error: string
}
