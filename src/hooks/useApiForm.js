import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { applyApiFieldErrors } from '../utils/apiErrors.js'

export function useApiForm(schema, mutationFn, onSuccess) {
  const form = useForm({ resolver: zodResolver(schema) })
  const { mutateAsync, reset } = useMutation({ mutationFn, gcTime: 0 })

  async function submit(values) {
    form.clearErrors('root.server')
    try {
      const data = await mutateAsync(values)
      onSuccess?.(data, values)
    } catch (error) {
      const values = form.getValues()
      let mapped = false
      applyApiFieldErrors(error, (name, details) => {
        if (Object.hasOwn(values, name)) {
          form.setError(name, details)
          mapped = true
        }
      })
      if (!mapped) {
        form.setError('root.server', { message: error.message })
      }
    } finally {
      reset()
    }
  }

  const input = (name) => ({ field: form.register(name), error: form.formState.errors[name] })
  return { form, submit, input }
}
