// custom error with a status code attached, so the error handler
// knows what to send back instead of always returning 500
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default AppError;
