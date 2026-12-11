import { z } from 'zod'
import { AD_PLACEMENTS } from '../utils/constants.js'

export const adsQuerySchema = z.object({
  placement: z.enum(AD_PLACEMENTS),
})
