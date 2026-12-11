import axios from 'axios'
import { API_TIMEOUT_MS } from '../utils/constants.js'
import { ApiError } from '../utils/apiErrors.js'

const defaultBaseUrl = import.meta.env.VITE_API_BASE_URL ? 'http://localhost:5000/api/v1' : '/api/v1'

export const transport = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || defaultBaseUrl,
  withCredentials: true,
  timeout: API_TIMEOUT_MS,
})

export async function requestData(config) {
  try {
    // Axios supplies application/json for object payloads.
    const { data: envelope } = await transport.request(config)
    if (envelope?.success !== true) {
      throw new Error('Phản hồi API không đúng định dạng')
    }
    return envelope.data
  } catch (error) {
    if (!axios.isAxiosError(error) || axios.isCancel(error)) throw error
    throw new ApiError(error)
  }
}
