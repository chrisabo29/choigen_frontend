import { comparisonSchema } from '../schemas/comparisonSchema.js'
import { requestData } from './api.js'

const requestComparison = (url, payload, signal) => requestData({
  method: 'post', url, data: comparisonSchema.parse(payload), signal,
})

export const validateProducts = (payload) => requestComparison('/comparisons/validate', payload)
export const compareProducts = (payload) => requestComparison('/comparisons', payload)
export const recommendProducts = (payload, signal) => requestComparison('/recommendations', payload, signal)
