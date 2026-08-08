// catches invalid ObjectId format, e.g. GET /rooms/123 where 123 isn't a real id
const isCastError = (error) => error.name === "CastError";

// catches mongoose unique index violations (e.g. duplicate email)
const isDuplicateKeyError = (error) => error.code === 11000;

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong";

  if (isCastError(err)) {
    statusCode = 404;
    message = "Resource not found";
  }

  if (isDuplicateKeyError(err)) {
    statusCode = 400;
    message = "Duplicate value, this already exists";
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
