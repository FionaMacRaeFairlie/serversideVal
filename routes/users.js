// routes/users.js
import express from "express";
import { z } from "zod";
import { validate } from "../middleware/validate.js";
import { createUserSchema } from "../schemas/userSchema.js";

const router = express.Router();

router.post("/users", validate(createUserSchema), (req, res) => {
  if (req.validationError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: req.validationError,
      user: { name: "", email: "", age: 0 },
    });
  }

  res.json({
    message: "User created",
    user: req.validated,
  });
});

export default router;
