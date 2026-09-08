import { useForm as useRHF } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

export const useForm = (schema, defaultValues = {}) => {
  const form = useRHF({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onBlur'
  })

  return form
}

export const useFieldArray = (form, name) => {
  return form.useFieldArray(name)
}