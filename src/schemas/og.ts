import * as z from "zod"

export const ogQuerySchema = z.object({
  title: z.string().trim().max(120).optional(),
  description: z.string().trim().max(240).optional(),
  cta: z.string().trim().max(40).optional(),
})

export type OgQuery = z.infer<typeof ogQuerySchema>
