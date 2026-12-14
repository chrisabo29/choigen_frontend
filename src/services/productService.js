import {
  productFilterSchema,
  productGroup,
  productSearchSchema,
} from '../schemas/productSchema.js'
import { mysqlIdSchema } from '../utils/validators.js'
import { requestData } from './api.js'

const productsPath = '/products'
const topCategoriesPath = productsPath + '/top-selling-categories'
const productUrl = (id) => productsPath + '/' + mysqlIdSchema.parse(id)
const get = (url, signal, params) => requestData({ method: 'get', url, params, signal })

function getProductPage(url, schema, query, signal) {
  const parsed = schema.safeParse(query)
  if (!parsed.success) throw new Error('Từ khóa hoặc bộ lọc sản phẩm không hợp lệ.')
  return get(url, signal, parsed.data)
}

export const getProducts = (query = {}, signal) =>
  getProductPage(productsPath, productFilterSchema, query, signal)
export const searchProducts = (query, signal) =>
  getProductPage(productsPath + '/search', productSearchSchema, query, signal)

export const getProductById = (id, signal) => get(productUrl(id), signal)
export const getRelatedProducts = (id, signal) => get(productUrl(id) + '/related', signal, { size: 3 })
export const getTopSellingCategories = (signal) => get(topCategoriesPath, signal)
export const getTopSellingProductByCategory = (categoryName, signal) =>
  get(topCategoriesPath + '/' + encodeURIComponent(productGroup.parse(categoryName)), signal)
