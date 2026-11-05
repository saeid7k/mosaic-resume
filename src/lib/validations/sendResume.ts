import { z } from "zod";

export const sendResumeSchema = z.object({
  email: z
    .email({ error: "Invalid email address" })
    .trim()
    .max(254, { error: "Email is too long" }),
});

export type SendResumeInput = z.infer<typeof sendResumeSchema>;
