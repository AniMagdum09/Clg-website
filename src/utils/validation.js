import { z } from 'zod'

export const emailSchema = z.string().email('Invalid email address')
export const phoneSchema = z.string().regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, 'Invalid phone number')
export const nameSchema = z.string().min(2, 'Name must be at least 2 characters').max(100)
export const messageSchema = z.string().min(20, 'Message must be at least 20 characters').max(2000)

export const contactFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema.optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: messageSchema
})

export const admissionEnquirySchema = z.object({
  studentName: nameSchema,
  parentName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  course: z.string().min(1, 'Please select a course'),
  category: z.string().min(1, 'Please select category'),
  state: z.string().min(1, 'Please select state'),
  board: z.string().min(1, 'Please select board'),
  percentage: z.number().min(0).max(100),
  message: z.string().max(1000).optional()
})

export const newsletterSchema = z.object({
  email: emailSchema
})

export const validateFile = (file, options = {}) => {
  const { maxSize = 5 * 1024 * 1024, allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'] } = options
  const errors = []

  if (file.size > maxSize) {
    errors.push(`File size must be less than ${maxSize / (1024 * 1024)}MB`)
  }

  if (!allowedTypes.includes(file.type)) {
    errors.push(`File type must be one of: ${allowedTypes.join(', ')}`)
  }

  return { valid: errors.length === 0, errors }
}

export const sanitizeInput = (input) => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
}