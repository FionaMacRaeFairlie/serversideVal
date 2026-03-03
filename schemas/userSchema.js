// schemas/userSchema.js
import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2),
  age: z.number().int().min(18),
});
