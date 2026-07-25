
export const validate = (schema) => async (req, res, next) => {
    try {
        const result = await schema.parse(req.body);
        req.body = result;
        next();
    } catch (error) {
        console.log(error);
        return res.status(400).json({
            success: false,
            message: "Validation Failed",
            error: error.issues.map((err) => ({
                field: err.path.join("."),
                message: err.message
            }))
        });
    }
};