"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Home, Network } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

// API Base URL - Update this to match your backend URL
// Priority: 1. NEXT_PUBLIC_API_BASE_URL env variable, 2. Auto-detect, 3. Fallback
const getApiBaseUrl = () => {
  // Use environment variable if set (highest priority)
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL
  }
  
  if (typeof window === 'undefined') {
    return 'http://localhost:3000'
  }
  
  // For localhost, use local backend
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:3000'
  }
  
  // For production/Vercel, check if we're on the same domain as backend
  // If backend is deployed separately, you MUST set NEXT_PUBLIC_API_BASE_URL
  const hostname = window.location.hostname
  
  // Try to detect backend URL from current domain
  // If frontend is on vercel.app, backend might be on a different domain
  // For now, return empty string to use relative path (requires backend proxy)
  // IMPORTANT: Set NEXT_PUBLIC_API_BASE_URL environment variable in production!
  console.warn('NEXT_PUBLIC_API_BASE_URL not set. Using relative path. This may cause 404 errors if backend is not proxied.')
  return ''
}

const API_BASE_URL = getApiBaseUrl()

export function ContactUsView({ children }: { children?: React.ReactNode }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    priority: "",
    description: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" })

  // Map category from form to backend category
  const mapCategoryToBackend = (category: string): string => {
    const categoryMap: Record<string, string> = {
      "General": "general_inquiry",
      "Partnership": "general_inquiry",
      "Support": "general_inquiry",
      "Feedback": "general_inquiry"
    }
    return categoryMap[category] || "general_inquiry"
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.description) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields (Name, Email, and Description).'
      })
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      })
      return
    }

    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: "" })

    try {
      const requestBody = {
        email: formData.email,
        name: formData.name,
        message: formData.description,
        subject: formData.category ? `${formData.category} - ${formData.name}` : `Contact Us - ${formData.name}`,
        category: mapCategoryToBackend(formData.category)
      }

      // Construct API URL - use Next.js API route if API_BASE_URL is empty
      const apiUrl = API_BASE_URL 
        ? `${API_BASE_URL}/api/parent/contact-form`
        : '/api/parent/contact-form' // Next.js API route will proxy to backend
      
      console.log('API_BASE_URL:', API_BASE_URL)
      console.log('Submitting to:', apiUrl)
      console.log('Request body:', requestBody)

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
        mode: 'cors', // Enable CORS
      })

      console.log('Response status:', response.status)
      console.log('Response URL:', response.url)

      // Handle 404 specifically
      if (response.status === 404) {
        const errorText = await response.text().catch(() => 'Unknown error')
        console.error('404 Error - Endpoint not found:', errorText)
        setSubmitStatus({
          type: 'error',
          message: `API endpoint not found (404). Please check if the backend is running and the endpoint is correct. URL: ${apiUrl}`
        })
        return
      }

      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text()
        console.error('Non-JSON response:', text)
        setSubmitStatus({
          type: 'error',
          message: `Server error (${response.status}). Please check if the backend is running. Response: ${text.substring(0, 100)}`
        })
        return
      }

      const data = await response.json()
      console.log('Response data:', data)

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Your message has been received. We will get back to you soon.'
        })
        // Reset form
        setFormData({
          name: "",
          email: "",
          category: "",
          priority: "",
          description: ""
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || `Failed to submit your message. (Status: ${response.status})`
        })
      }
    } catch (error: any) {
      console.error('Error submitting form:', error)
      console.error('API_BASE_URL:', API_BASE_URL)
      let errorMessage = 'An error occurred while submitting your message. Please try again later.'
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        errorMessage = `Cannot connect to server. Please check if the backend is running at ${API_BASE_URL}. If you're using a different backend URL, please set NEXT_PUBLIC_API_BASE_URL environment variable.`
      } else if (error.message) {
        errorMessage = `Error: ${error.message}`
      }
      
      setSubmitStatus({
        type: 'error',
        message: errorMessage
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-[#DADADA] bg-white px-4 text-base text-[#222] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"

  return (
    <main className="min-h-screen bg-white font-sans text-[#222]">
      <Navbar />
      <section className="mx-auto flex max-w-[1080px] flex-col items-center px-6 pb-10 pt-16 text-center">
        <h1 className="text-4xl font-[590] tracking-tight md:text-5xl">We’re here to help.</h1>
        <p className="mt-4 max-w-2xl text-base text-[#5E5E5E] md:text-lg">
          Whether you’re a parent, educator, or learning centre, send us a message and our team will guide you.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/member/contact-hero.jpg"
          alt=""
          className="mt-8 h-auto w-full max-w-[960px] rounded-3xl object-cover"
        />
      </section>

      <section className="mx-auto max-w-[760px] px-6 pb-16">
        <h2 className="text-center text-2xl font-[590] md:text-[32px]">Tell us what you need</h2>
        <p className="mt-3 text-sm text-[#5E5E5E]">We usually respond within a few working days.</p>
        <div className="mt-10 grid gap-8 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3">
            <Home className="size-7" strokeWidth={1.5} />
            <p className="text-lg font-[590]">Email us</p>
            <a href="mailto:theclasszclassz@gmail.com" className="text-sm text-[#5E5E5E]">
              theclasszclassz@gmail.com
            </a>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Heart className="size-7" strokeWidth={1.5} />
            <p className="text-lg font-[590]">Call us</p>
            <a href="tel:+85212345678" className="text-sm text-[#5E5E5E]">
              +852 1234 5678
            </a>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Network className="size-7" strokeWidth={1.5} />
            <p className="text-lg font-[590]">Working hours</p>
            <p className="text-sm text-[#5E5E5E]">Mon–Sun · 08:00–19:00</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          <label className="block">
            <span className="sr-only">Enter your full name</span>
            <input
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your full name"
              className={`${fieldClass} h-12`}
            />
          </label>
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@example.com"
              className={`${fieldClass} h-12`}
            />
          </label>
          <FormSelect
            id="category"
            label="Parent, educator, or learning centre"
            placeholder="Parent, educator, or learning centre"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <FormSelect
            id="priority"
            label="Select a priority"
            placeholder="Select a priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            isPriority={true}
          />
          <label className="block">
            <span className="sr-only">Tell us how we can help</span>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Tell us how we can help"
              className={`${fieldClass} py-3`}
            />
          </label>
          {submitStatus.type ? (
            <div
              className={`rounded-lg p-4 ${
                submitStatus.type === "success"
                  ? "border border-green-200 bg-green-50 text-green-800"
                  : "border border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {submitStatus.message}
            </div>
          ) : null}
          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 rounded-full bg-[#0ABAB5] px-6 text-base text-white hover:bg-[#00b3a3] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit request"}
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-[760px] px-6 pb-20 text-center">
        <h2 className="text-2xl font-[590] md:text-[32px]">Need a faster answer?</h2>
        <p className="mt-3 text-sm text-[#5E5E5E] md:text-base">Browse the most common questions before submitting a request.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/faqs?audience=parent" className="inline-flex h-11 items-center rounded-full bg-[#0ABAB5] px-6 text-sm font-[590] text-white">
            Parent FAQs
          </Link>
          <Link href="/faqs?audience=centre" className="inline-flex h-11 items-center rounded-full border border-[#222] bg-white px-6 text-sm font-[590] text-[#222]">
            Centre FAQs
          </Link>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-sm text-[#5E5E5E]">
          Need help with a booked class? Parents cannot cancel directly. Submit an exceptional-circumstances request for ClassZ CS review.
        </p>
        <Link
          href="/cancellation-review"
          className="mt-4 inline-flex h-11 items-center rounded-full bg-[#0ABAB5] px-6 text-sm font-[590] text-white"
        >
          Request cancellation review
        </Link>
      </section>
      {children}
      <Footer />
    </main>
  )
}

function FormSelect({
  id,
  label,
  placeholder,
  value,
  onChange,
  isPriority = false,
}: {
  id: string
  label: string
  placeholder: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  isPriority?: boolean
}) {
  const { t } = useLanguage()
  
  // Determine which options to show based on the field id
  const getOptions = () => {
    if (id === "category") {
      return [
        t("contactPage.form.category.optionGeneral"),
        t("contactPage.form.category.optionPartnership"),
        t("contactPage.form.category.optionSupport"),
        t("contactPage.form.category.optionFeedback"),
      ]
    } else if (id === "priority") {
      return [
        t("contactPage.form.priority.optionLow"),
        t("contactPage.form.priority.optionMedium"),
        t("contactPage.form.priority.optionHigh"),
      ]
    }
    return []
  }

  const options = getOptions()

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value || ""}
          onChange={onChange}
          className="h-12 w-full appearance-none rounded-xl border border-[#DADADA] bg-white px-4 pr-10 text-base text-[#222] focus:outline-none focus:ring-2 focus:ring-[#0ABAB5]"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {isPriority ? (
            <>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </>
          ) : (
            options.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))
          )}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#B0B7C3]">▾</span>
      </div>
    </div>
  )
}

