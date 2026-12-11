import { z } from 'zod'
import { MAX_MYSQL_ID } from './constants.js'

const utf8Encoder = new TextEncoder()

export const utf8ByteLength = (value) => utf8Encoder.encode(value).byteLength

export const mysqlIdSchema = z.union([
  z.string(),
  z.number().refine(Number.isSafeInteger, 'ID dạng số phải là số nguyên an toàn'),
])
  .transform(String)
  .refine(
    (value) => /^[1-9][0-9]{0,18}$/.test(value) && BigInt(value) <= MAX_MYSQL_ID,
    'ID phải là số nguyên dương trong giới hạn BIGINT',
  )

export function isValidEmail(value) {
  const [local, domain, extra] = value.normalize('NFC').split('@')
  if (!local || !domain || extra !== undefined || utf8ByteLength(local) > 64) return false

  // Joi accepts dot-separated RFC 5321 atoms and SMTPUTF8 local parts.
  const atom = /^[a-z0-9_!#$%&'*+\-/=?^`{|}~\u0080-\u{10ffff}]+$/u
  if (!local.split('.').every((part) => atom.test(part))) return false
  if (/[\s%:/\\#?!$&'()*+,;=]/u.test(domain)) return false
  if ([...domain].some((char) => char.charCodeAt(0) < 33 || char.charCodeAt(0) === 127)) return false

  // Use the browser URL parser for IDNA conversion before validating DNS labels.
  let host
  try {
    host = new URL('http://' + domain).hostname
  } catch {
    return false
  }
  const labels = host.split('.')
  const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u
  return labels.length >= 2
    && /^[a-z]/u.test(labels.at(-1))
    && labels.every((part) => label.test(part))
}
