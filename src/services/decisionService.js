import { decisionSchema } from '../schemas/comparisonSchema.js'
import { requestData } from './api.js'

export const saveDecision = (payload) => requestData({
  method: 'post', url: '/decisions', requiresAuth: true, data: decisionSchema.parse(payload),
})
