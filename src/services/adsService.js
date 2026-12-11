import { adsQuerySchema } from '../schemas/catalogSchema.js'
import { requestData } from './api.js'

export const getAds = (query = {}, signal) => requestData({
  method: 'get', url: '/brand-ads', params: adsQuerySchema.parse(query), signal,
})
