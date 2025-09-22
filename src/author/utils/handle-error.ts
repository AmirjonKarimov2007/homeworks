import { HttpException } from "@nestjs/common"

export const handleError = (error: any) => {
    const message = error.response?.message
    const statuscode = error.response?.statusCode
    throw new HttpException(message, statuscode)
}
