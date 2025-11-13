import { z } from 'zod'

export interface UseCustomFormOptions<T extends z.ZodTypeAny> {
  schema: T
  initialValues: z.infer<T>
  onSubmit?: (values: z.infer<T>) => void | Promise<void>
}
