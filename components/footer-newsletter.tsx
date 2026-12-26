'use client'

import { useState, type FormEvent } from 'react'
import { storeNewsletterSubscriptionCookie } from '@/lib/browser-preferences'

export function FooterNewsletter() {
  const [email, setEmail] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setPending(true)
    setMessage('')
    setError(false)

    try {
      const response = await fetch('/api/subscribe/newsletter', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          consent: form.get('newsletter-consent') === 'on',
          website: form.get('website'),
        }),
      })
      const result = await response.json().catch(() => ({})) as { error?: string }
      if (!response.ok) {
        setError(true)
        setMessage(result.error || 'Signup is temporarily unavailable. Please try again.')
        return
      }
      storeNewsletterSubscriptionCookie()
      setMessage('Thanks for signing up. Please check your inbox for a confirmation email to complete your subscription.')
      setEmail('')
      formElement.reset()
    } catch {
      setError(true)
      setMessage('Signup is temporarily unavailable. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="footer-newsletter" aria-label="Newsletter signup">
      <form className="footer-newsletter__form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="footer-newsletter-email">Your email address</label>
        <div className="footer-newsletter__field">
          <input
            id="footer-newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
          />
          <button type="submit" disabled={pending}>
            {pending ? 'Sending…' : 'Send'}
          </button>
        </div>
        <input
          className="footer-newsletter__honeypot"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <label className="footer-newsletter__consent">
          <input type="checkbox" name="newsletter-consent" required />
          <span>I agree to receive occasional emails. I can unsubscribe at any time.</span>
        </label>
      </form>
      {message && <p className={`footer-newsletter__message${error ? ' is-error' : ''}`} role="status">{message}</p>}
    </section>
  )
}
