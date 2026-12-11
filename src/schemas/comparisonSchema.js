import { z } from 'zod'
import { MAX_COMPARISON_PRODUCTS } from '../utils/constants.js'
import { mysqlIdSchema, utf8ByteLength } from '../utils/validators.js'

const productIds = z.array(mysqlIdSchema)
  .min(2, 'Cần chọn ít nhất 2 sản phẩm để so sánh')
  .max(MAX_COMPARISON_PRODUCTS, 'Chỉ có thể so sánh tối đa 4 sản phẩm')
  .refine((ids) => new Set(ids).size === ids.length, 'Danh sách sản phẩm có ID trùng lặp')

export const comparisonSchema = z.strictObject({ productIds })
export const decisionSchema = comparisonSchema.extend({
  recommendation: z.string().refine(
    (value) => utf8ByteLength(value) <= 65_535,
    'Ghi chú tối đa 65.535 byte UTF-8',
  ).nullable().default(null),
})
