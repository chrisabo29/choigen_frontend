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

export const getProducts = (query = {}, signal) =>
  get(productsPath, signal, productFilterSchema.parse(query))
export const searchProducts = (query, signal) =>
  get(productsPath + '/search', signal, productSearchSchema.parse(query))
export const getProductById = (id, signal) => get(productUrl(id), signal)
export const getTopSellingCategories = (signal) => get(topCategoriesPath, signal)
export const getTopSellingProductByCategory = (categoryName, signal) =>
  get(topCategoriesPath + '/' + encodeURIComponent(productGroup.parse(categoryName)), signal)
