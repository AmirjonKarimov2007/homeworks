export const successResponse = (data: object, statusCode = 201) => {
    console.log();
    (data)
    return {
        statusCode,
        message: "Method Doing Sucessfully",
        data
    };
};