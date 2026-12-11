import { paginationSchema } from '../schemas/productSchema.js'
import { mysqlIdSchema } from '../utils/validators.js'

const privateKey = ['account']
const account = (sessionVersion) => [...privateKey, sessionVersion]
const history = (sessionVersion) => [...account(sessionVersion), 'history']
const historyLists = (sessionVersion) => [...history(sessionVersion), 'list']

export const queryKeys = {
  private: privateKey,
  products: (query = {}) => ['products', 'list', query],
  product: (id) => ['products', 'detail', mysqlIdSchema.parse(id)],
  topSellingCategories: ['products', 'top-selling-categories'],
  topSellingProduct: (category) => ['products', 'top-selling-categories', category],
  profile: (sessionVersion) => [...account(sessionVersion), 'profile'],
  historyLists,
  historyList: (sessionVersion, query = {}) => [
    ...historyLists(sessionVersion), paginationSchema.parse(query),
  ],
  historyDetail: (sessionVersion, id) => [
    ...history(sessionVersion), 'detail', mysqlIdSchema.parse(id),
  ],
}
