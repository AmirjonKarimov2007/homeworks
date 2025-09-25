import { HttpException } from "@nestjs/common"

export const handleError = (error) => {
    const message = error.response?.message;
    const statusCode = error.response?.statusCode;
    throw new HttpException(message, statusCode);
};