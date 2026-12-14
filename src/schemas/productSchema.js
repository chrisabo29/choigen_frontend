import { z } from 'zod'
import { MAX_SEARCH_INPUT_LENGTH } from '../utils/constants.js'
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
  sortBy: z.enum(['name', 'price', 'created_at', 'rating', 'sold']).optional(),
  order: z.string().toLowerCase().pipe(z.enum(['asc', 'desc'])).default('desc'),
}

const price = numericQuery(z.number().min(0).max(9_999_999_999_999.99))
const filters = {
  brandId: mysqlIdSchema.optional(),
  minPrice: price.optional(),
  maxPrice: price.optional(),
  minRating: numericQuery(z.number().min(0).max(5)).optional(),
}

function productQuery(fields) {
  return z.strictObject({ page, size: pageSize.optional(), limit: pageSize.optional(), ...fields })
    .refine(({ size, limit }) => size === undefined || limit === undefined, {
      path: ['limit'],
      message: 'Chỉ gửi size hoặc limit',
    })
    .refine(({ minPrice, maxPrice }) => minPrice === undefined || maxPrice === undefined || minPrice <= maxPrice, {
      path: ['minPrice'],
      message: 'Giá từ phải nhỏ hơn hoặc bằng giá đến',
    })
    .transform(({ size, limit, ...query }) =>
      limit === undefined ? { ...query, size: size ?? 8 } : { ...query, limit },
    )
}

export const productFilterSchema = productQuery({
  ...sortOptions,
  keyword: keyword.optional(),
  productGroup: productGroup.optional(),
  ...filters,
})
export const productSearchSchema = productQuery({
  ...sortOptions,
  keyword: z.string().trim().min(1).max(MAX_SEARCH_INPUT_LENGTH),
  ...filters,
})
