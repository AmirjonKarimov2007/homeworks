export const successResponse = (data: object, statusCode = 201) => {
    return {
        statusCode,
        message: "Method Doing Sucessfully",
        data
    };
};