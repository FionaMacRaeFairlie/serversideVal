// middleware/validate.js

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    // Convert Zod issues →  preferred format
    req.validationError = result.error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
    return next(); // Pass control back to the route
  }

  req.validated = result.data;
  next();
};
