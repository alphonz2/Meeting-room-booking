import AppError from "../utils/AppError.js";

// takes a zod schema and returns a middleware that checks req.body against it
const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // grab the first error message, no need to dump the whole zod error object
      const firstError = result.error.errors[0];
      return next(new AppError(firstError.message, 400));
    }

    req.body = result.data; // use the parsed/cleaned data from now on
    next();
  };
};

export default validate;
