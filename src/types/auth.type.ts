export type ErrLike = {
  issues?: Array<{ path?: Array<string | number>; message: string }>
  response?: { data?: { errors?: Record<string, unknown> } }
}
