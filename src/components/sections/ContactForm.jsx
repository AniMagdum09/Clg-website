import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Input, Textarea, Select, Button, LoadingSpinner } from '@components/ui'
import { CheckCircle, AlertCircle, Send } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number').optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters')
})

const subjects = [
  { value: 'admissions', label: 'Admissions Enquiry' },
  { value: 'placements', label: 'Placements & Training' },
  { value: 'academics', label: 'Academic Programs' },
  { value: 'research', label: 'Research & Ph.D.' },
  { value: 'campus', label: 'Campus Facilities' },
  { value: 'alumni', label: 'Alumni Relations' },
  { value: 'other', label: 'Other' }
]

export const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data) => {
    setSubmitStatus('submitting')
    setErrorMessage('')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitStatus('success')
      reset()
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Failed to submit. Please try again later.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <AnimatePresence mode="wait">
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 flex items-center gap-3"
            role="alert"
          >
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
            <div>
              <p className="font-medium text-green-800 dark:text-green-300">Message Sent Successfully!</p>
              <p className="text-sm text-green-700 dark:text-green-400">We'll get back to you within 24 hours.</p>
            </div>
          </motion.div>
        )}
        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center gap-3"
            role="alert"
          >
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
            <p className="text-red-800 dark:text-red-300">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register('name')}
          required
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register('email')}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Phone Number (Optional)"
          type="tel"
          placeholder="+91 98765 43210"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Select
          label="Subject"
          placeholder="Select a subject"
          options={subjects}
          error={errors.subject?.message}
          {...register('subject')}
          required
        />
      </div>

      <Textarea
        label="Message"
        placeholder="Describe your enquiry in detail..."
        rows={5}
        error={errors.message?.message}
        {...register('message')}
        required
      />

      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={isSubmitting}
        rightIcon={<Send className="w-5 h-5" />}
        className="pt-2"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>

      <p className="text-xs text-gray-500 dark:text-gray-500 text-center">
        By submitting this form, you agree to our <a href="/privacy" className="underline hover:text-primary-600">Privacy Policy</a> and <a href="/terms" className="underline hover:text-primary-600">Terms of Use</a>.
      </p>
    </form>
  )
}

import { useState } from 'react'