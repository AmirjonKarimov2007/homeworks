export const successResponse = (data: object, statusCode: number=201) => {
    return {
        statusCode,
        messsage: "Process is successfully complated",
        data: data
    };
};