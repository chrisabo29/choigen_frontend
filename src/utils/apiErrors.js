const statusMessages = {
  400: 'Dữ liệu đầu vào không hợp lệ',
  401: 'Bạn cần đăng nhập hoặc phiên đã hết hạn',
  403: 'Yêu cầu bị từ chối',
  404: 'Không tìm thấy tài nguyên',
  409: 'Dữ liệu đã thay đổi hoặc bị trùng',
  429: 'Bạn đã gửi quá nhiều yêu cầu',
  500: 'Máy chủ gặp lỗi',
  503: 'Dịch vụ tạm thời không khả dụng',
}

export class ApiError extends Error {
  constructor(error) {
    const status = error.response?.status
    const payload = error.response?.data
    super(
      payload?.message || statusMessages[status] || (
        status === undefined ? 'Không thể kết nối đến máy chủ' : 'Yêu cầu thất bại'
      ),
      { cause: error },
    )
    this.name = 'ApiError'
    this.status = status
    this.code = error.code
    this.errors = payload?.errors ?? null
    this.retryAfter = error.response?.headers?.['retry-after'] ?? null
  }
}

export function applyApiFieldErrors(error, setError) {
  if (!Array.isArray(error.errors)) return false

  const fieldErrors = error.errors.filter(({ field }) => /^body\..+/.test(field))
  for (const { field, message } of fieldErrors) {
    setError(field.slice('body.'.length), { type: 'server', message })
  }
  return fieldErrors.length > 0
}
