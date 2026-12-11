import { z } from 'zod'
import { mysqlIdSchema } from '../utils/validators.js'

const numericQuery = (schema) => z.preprocess((value) => {
  if (typeof value !== 'string' || !value.trim()) return value
  return /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(value.trim())
    ? Number(value)
    : value
}, schema)

const page = numericQuery(z.number().int().min(0).max(1_000_000)).default(0)
const pageSize = numericQuery(z.number().int().min(1).max(100))

export const paginationSchema = z.strictObject({ page, size: pageSize.default(8) })
export const productGroup = z.string().trim().min(1).max(100)
const keyword = z.string().trim().min(1).max(255)
const sortOptions = {
  sortBy: z.enum(['name', 'price', 'created_at', 'rating', 'sold']).default('created_at'),
  order: z.string().toLowerCase().pipe(z.enum(['asc', 'desc'])).default('desc'),
}

function productQuery(fields) {
  return z.strictObject({ page, size: pageSize.optional(), limit: pageSize.optional(), ...fields })
    .refine(({ size, limit }) => size === undefined || limit === undefined, {
      path: ['limit'],
      message: 'Chỉ gửi size hoặc limit',
    })
    .transform(({ size, limit, ...query }) =>
      limit === undefined ? { ...query, size: size ?? 8 } : { ...query, limit },
    )
}

export const productFilterSchema = productQuery({
  ...sortOptions,
  keyword: keyword.optional(),
  productGroup: productGroup.optional(),
  brandId: mysqlIdSchema.optional(),
})
export const productSearchSchema = productQuery({
  ...sortOptions,
  keyword,
  brandId: mysqlIdSchema.optional(),
})
