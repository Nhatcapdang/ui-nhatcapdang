import * as z from "zod"

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, "Enter at least 2 characters"),
  lastName: z.string().trim().min(2, "Enter at least 2 characters"),
  email: z.email("Enter a valid email address"),
  bio: z.string().trim().min(10, "Write at least 10 characters"),
  company: z.string().trim().min(2, "Enter at least 2 characters"),
  website: z
    .string()
    .trim()
    .pipe(
      z.union([
        z.literal(""),
        z.url("Enter a full URL, including https://"),
      ])
    ),
})

export type Profile = z.infer<typeof profileSchema>
