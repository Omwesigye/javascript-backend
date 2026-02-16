 

export const notFound = (req, res, next) => {
  const error = new Error(`Route ${req.originalUrl} not found`);
  error.statusCode = 404;
  next(error);
};


export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

 
  if (err.code) {
    switch (err.code) {
      // Unique constraint violation
      case "23505":
        statusCode = 400;
        message = "Resource already exists";
        break;

      // Foreign key violation
      case "23503":
        statusCode = 400;
        message = "Invalid reference to related resource";
        break;

      // Not null violation
      case "23502":
        statusCode = 400;
        message = "Missing required field";
        break;

      // Invalid text representation (e.g. UUID)
      case "22P02":
        statusCode = 400;
        message = "Invalid input format";
        break;

      default:
        break;
    }
  }

  res.status(statusCode).json({
    status: "error",
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
      code: err.code,
    }),
  });
};
