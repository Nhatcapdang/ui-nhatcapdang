import * as z from "zod"

export const registryItemSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  dependencies: z.array(z.string()).optional(),
  registryDependencies: z.array(z.string()).optional(),
  files: z
    .array(
      z.object({
        path: z.string().min(1),
        target: z.string().min(1).optional(),
        type: z.string().optional(),
      })
    )
    .optional(),
})

export type RegistryItem = z.infer<typeof registryItemSchema>
