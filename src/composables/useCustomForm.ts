import { reactive } from 'vue'
import { z } from 'zod'
import type { UseCustomFormOptions } from '@/types/form.type'

export function useCustomForm<T extends z.ZodTypeAny>({
  schema,
  initialValues,
  onSubmit,
}: UseCustomFormOptions<T>) {
  const form = reactive(initialValues as unknown as Record<string, unknown>) as z.infer<T>
  const errors = reactive<Record<string, string>>({})

  const validate = () => {
    const result = schema.safeParse(form)
    Object.keys(errors).forEach((key) => delete errors[key])

    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path.join('.')
        errors[key] = issue.message
      }
      return false
    }
    return true
  }

  const onSubmitHandler = async () => {
    const isValid = validate()
    if (!isValid) return
    if (onSubmit) await onSubmit(form as z.infer<T>)
  }

  const resetForm = () => {
    const iv = initialValues as unknown as Record<string, unknown>
    const target = form as unknown as Record<string, unknown>
    for (const key of Object.keys(iv)) {
      target[key] = iv[key]
    }
    Object.keys(errors).forEach((key) => delete errors[key])
  }

  return {
    form,
    errors,
    validate,
    onSubmit: onSubmitHandler,
    resetForm,
  } as {
    form: z.infer<T>
    errors: Record<string, string>
    validate: () => boolean
    onSubmit: () => Promise<void>
    resetForm: () => void
  }
}
