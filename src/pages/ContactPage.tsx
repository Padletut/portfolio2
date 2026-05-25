import { useState, type ChangeEvent, type FormEvent } from 'react'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { contactMethods } from '../data/siteContent'
import {
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from '../utils/contactFormValidation'
import {
  cardFocusClassName,
  contentFrameClassName,
  skipLinkClassName,
  solidButtonClassName,
} from '../uiClassNames'

const panelClassName =
  'mx-auto w-full max-w-[52rem] rounded-[0.5rem] border border-[rgba(242,206,125,0.14)] bg-[rgba(17,16,55,0.58)] shadow-[0_20px_45px_rgba(10,10,40,0.22)] backdrop-blur-[18px]'

const detailItemClassName =
  'grid justify-items-center gap-3 rounded-[0.5rem] bg-[rgba(242,206,125,0.06)] px-5 py-6 text-center shadow-[inset_0_0_0_1px_rgba(242,206,125,0.04)]'

const detailLabelClassName =
  'max-w-[14ch] text-[0.96rem] uppercase tracking-[0.08em] text-[var(--color-accent-bright)] sm:text-[1.02rem]'

const detailValueClassName =
  'block max-w-[22ch] break-words text-[1.12rem] leading-[1.45] text-[var(--color-accent)] sm:text-[1.22rem] lg:text-[1.3rem]'

const detailLinkClassName =
  `${detailValueClassName} transition hover:underline hover:decoration-2 hover:underline-offset-[0.18em] ${cardFocusClassName}`

const heroTextStackClassName =
  'mx-auto grid w-full max-w-[46rem] justify-items-center gap-8 text-center sm:gap-9 lg:gap-10'

const formIntroStackClassName =
  'mx-auto mb-8 grid w-full max-w-[36rem] justify-items-center gap-4 text-center sm:mb-10 sm:gap-5'

const fieldClassName =
  'peer w-full rounded-xl border bg-[rgba(255,255,255,0.96)] px-5 text-[var(--color-ink)] placeholder:text-transparent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.36)]'

const inputFieldClassName =
  `min-h-16 pt-7 pb-3 ${fieldClassName}`

const textareaFieldClassName =
  `min-h-[10rem] resize-y pt-8 pb-4 ${fieldClassName}`

const fieldErrorClassName =
  'border-[rgba(255,177,177,0.72)] focus-visible:ring-[rgba(255,177,177,0.38)]'

const fieldWrapperClassName =
  'relative'

const floatingLabelBaseClassName =
  'pointer-events-none absolute left-5 origin-left transform-gpu font-medium leading-none transition-transform duration-100 ease-out motion-reduce:transition-none'

function getFloatingInputLabelClassName(hasValue: boolean) {
  return `${floatingLabelBaseClassName} top-1/2 -translate-y-1/2 text-base normal-case tracking-normal text-[rgba(40,39,81,0.46)] ${
    hasValue
      ? 'translate-y-[-1.15rem] scale-[0.82] uppercase tracking-[0.08em] text-[rgba(40,39,81,0.58)]'
      : ''
  } peer-focus:translate-y-[-1.15rem] peer-focus:scale-[0.82] peer-focus:uppercase peer-focus:tracking-[0.08em] peer-focus:text-[rgba(40,39,81,0.58)]`
}

function getFloatingTextareaLabelClassName(hasValue: boolean) {
  return `${floatingLabelBaseClassName} top-6 text-base normal-case tracking-normal text-[rgba(40,39,81,0.46)] ${
    hasValue
      ? '-translate-y-4 scale-[0.82] uppercase tracking-[0.08em] text-[rgba(40,39,81,0.58)]'
      : ''
  } peer-focus:-translate-y-4 peer-focus:scale-[0.82] peer-focus:uppercase peer-focus:tracking-[0.08em] peer-focus:text-[rgba(40,39,81,0.58)]`
}

const fieldMessageClassName =
  'mt-2 text-sm font-medium text-[var(--color-accent-bright)]'

const formErrorMessageClassName =
  'text-center font-semibold text-[#ffd3d3]'

const formSuccessMessageClassName =
  'text-center font-semibold text-[var(--color-accent-bright)]'

const initialFormValues: ContactFormValues = {
  name: '',
  email: '',
  message: '',
}

function encodeNetlifyForm(formData: FormData) {
  const payload = new URLSearchParams()

  formData.forEach((value, key) => {
    if (typeof value === 'string') {
      payload.append(key, value)
    }
  })

  return payload.toString()
}

export default function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(initialFormValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [statusMessage, setStatusMessage] = useState('')
  const [submitErrorMessage, setSubmitErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.currentTarget

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))

    setErrors((currentErrors) => {
      if (!currentErrors[name as keyof ContactFormErrors]) {
        return currentErrors
      }

      const nextErrors = { ...currentErrors }

      delete nextErrors[name as keyof ContactFormErrors]

      return nextErrors
    })

    setSubmitErrorMessage('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formElement = event.currentTarget
    const formData = new FormData(formElement)
    const honeypotValue = formData.get('bot-field')?.toString().trim()

    if (honeypotValue) {
      return
    }

    const validationErrors = validateContactForm(values)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatusMessage('')
      setSubmitErrorMessage('Please correct the highlighted fields and try again.')

      const firstInvalidField = Object.keys(validationErrors)[0]

      if (firstInvalidField) {
        const firstInvalidElement = formElement.querySelector<HTMLInputElement | HTMLTextAreaElement>(
          `[name="${firstInvalidField}"]`,
        )

        firstInvalidElement?.focus()
      }

      return
    }

    setErrors({})
    setSubmitErrorMessage('')
    setStatusMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: encodeNetlifyForm(formData),
      })

      if (!response.ok) {
        throw new Error('Netlify form submission failed.')
      }

      const submittedName = values.name.trim()

      setValues(initialFormValues)
      setStatusMessage(
        submittedName
          ? `Thanks, ${submittedName}. Your message was sent successfully.`
          : 'Your message was sent successfully.',
      )
    } catch {
      setSubmitErrorMessage('Something went wrong while sending your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-svh bg-[var(--color-paper)]">
      <a className={skipLinkClassName} href="#contact-main">
        Skip to main content
      </a>

      <div className="contact-hero-surface relative isolate overflow-hidden bg-[var(--color-surface)] bg-cover bg-top bg-no-repeat bg-fixed max-[900px]:bg-scroll">
        <div aria-hidden="true" className="hero-radial-overlay pointer-events-none absolute inset-0 -z-10" />

        <SiteHeader />

        <main id="contact-main" className="pb-20 sm:pb-28 lg:pb-36">
          <section
            className={`${contentFrameClassName} pb-10 pt-20 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-34`}
            aria-labelledby="contact-title"
          >
            <div className={heroTextStackClassName}>
              <h1
                id="contact-title"
                className="max-w-[11.5ch] text-balance font-display text-[2.45rem] font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--color-accent)] sm:max-w-[12ch] sm:text-[3.35rem] lg:max-w-[13ch] lg:text-[4.35rem] xl:text-[5rem]"
              >
                Let&apos;s Build Better Interfaces
              </h1>
              <p className="max-w-[34rem] text-[1.02rem] leading-[1.8] text-[var(--color-accent-bright)] sm:text-[1.15rem] lg:text-[1.3rem]">
                Reach out to explore how thoughtful frontend engineering can support your product goals.
              </p>
            </div>
          </section>

          <section className={`${contentFrameClassName} pb-8 sm:pb-10 lg:pb-12`} aria-labelledby="contact-details-title">
            <div className={`${panelClassName} p-5 sm:p-7 lg:p-8`}>
              <h2 id="contact-details-title" className="sr-only">
                Contact details
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
                {contactMethods.map((method) => (
                  <div key={method.label} className={detailItemClassName}>
                    <dt className={detailLabelClassName}>{method.label}</dt>
                    <dd className="m-0">
                      {method.href ? (
                        <a className={detailLinkClassName} href={method.href}>
                          {method.value}
                        </a>
                      ) : (
                        <span className={detailValueClassName}>{method.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className={contentFrameClassName} aria-labelledby="contact-form-title">
            <div className={`${panelClassName} p-6 text-[var(--color-paper)] sm:p-8 lg:p-10`}>
              <div className={formIntroStackClassName}>
                <h2
                  id="contact-form-title"
                  className="max-w-[12ch] text-balance font-heading text-[2.05rem] font-normal leading-[1.05] text-[var(--color-accent)] sm:text-[2.55rem] lg:text-[3rem]"
                >
                  Stay Connected
                </h2>

                <p className="max-w-[31rem] text-[1rem] leading-[1.7] text-[var(--color-accent-bright)] sm:text-[1.08rem]">
                  Send a short message and I will get back to you with the next practical step.
                </p>
              </div>

              <form
                className="mx-auto grid w-full max-w-[46rem] gap-5 sm:gap-6"
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                noValidate
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" defaultValue="contact" />

                <p className="hidden" aria-hidden="true">
                  <label htmlFor="bot-field">
                    Do not fill this field if you are human.
                    <input id="bot-field" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className={fieldWrapperClassName}>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder=" "
                    required
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${inputFieldClassName} ${errors.name ? fieldErrorClassName : 'border-[rgba(242,206,125,0.16)]'}`}
                  />

                  <label className={getFloatingInputLabelClassName(Boolean(values.name))} htmlFor="name">
                    Name
                  </label>

                  {errors.name ? (
                    <p id="name-error" className={fieldMessageClassName} role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className={fieldWrapperClassName}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder=" "
                    required
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`${inputFieldClassName} ${errors.email ? fieldErrorClassName : 'border-[rgba(242,206,125,0.16)]'}`}
                  />

                  <label className={getFloatingInputLabelClassName(Boolean(values.email))} htmlFor="email">
                    Email Address
                  </label>

                  {errors.email ? (
                    <p id="email-error" className={fieldMessageClassName} role="alert">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className={fieldWrapperClassName}>
                  <textarea
                    id="message"
                    name="message"
                    placeholder=" "
                    required
                    rows={6}
                    value={values.message}
                    onChange={handleChange}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${textareaFieldClassName} ${errors.message ? fieldErrorClassName : 'border-[rgba(242,206,125,0.16)]'}`}
                  />

                  <label className={getFloatingTextareaLabelClassName(Boolean(values.message))} htmlFor="message">
                    Message
                  </label>

                  {errors.message ? (
                    <p id="message-error" className={fieldMessageClassName} role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button type="submit" className={`${solidButtonClassName} mt-2 w-full`} disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send'}
                </button>

                {submitErrorMessage ? (
                  <p className={formErrorMessageClassName} role="alert">
                    {submitErrorMessage}
                  </p>
                ) : null}

                {statusMessage ? (
                  <p className={formSuccessMessageClassName} role="status">
                    {statusMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}