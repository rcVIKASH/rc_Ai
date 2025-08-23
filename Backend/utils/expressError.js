class expressError extends Error {
  constructor(message = "An error occurred", statusCode = 500) {
    super(message);

    this.statusCode = statusCode;
    this.message = message;
    this.status = String(statusCode).startsWith("4") ? "fail" : "error";
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default expressError;