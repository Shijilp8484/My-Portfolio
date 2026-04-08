import React, { useMemo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Contact.css'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const email = 'hello@portfolio.com'
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const contactLinks = useMemo(
    () => [
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammed-shijil-p-/', hint: 'Connect' },
      { name: 'Instegram', url: '#', hint: 'Shots' },
      { name: 'Behance', url: 'https://www.behance.net/shijilp1', hint: 'Case studies' },
      { name: 'Github', url: 'https://github.com/', hint: 'Case studies' },

      // { name: 'Github', url: '#', hint: 'Case studies' }

    ],
    [],
  )

  const mailtoHref = useMemo(() => {
    const subject = name ? `Portfolio inquiry — ${name}` : 'Portfolio inquiry'
    const body = message || 'Hi! I’d love to talk about a project…'
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [email, name, message])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      // ignore if clipboard is unavailable
    }
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Let’s work together
        </motion.h2>
        <motion.p
          className="contact-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Tell me what you’re making. I’ll reply quickly.
        </motion.p>

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          whileHover={{ y: -2 }}
        >
          <div className="contact-card__glow" aria-hidden="true" />

          {/* <div className="contact-top">
            <div className="contact-badge">Available for freelance</div>
            <div className="contact-actions">
              <button className="contact-chip" type="button" onClick={copyEmail}>
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a className="contact-chip contact-chip--primary" href={mailtoHref}>
                Email me
              </a>
            </div>
          </div> */}

          <div className="contact-grid">
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = mailtoHref
              }}
            >
              <label className="field">
                <span className="field__label">Your name</span>
                <input
                  className="field__input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span className="field__label">Message</span>
                <textarea
                  className="field__input field__input--textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A quick note about your project…"
                  rows={4}
                />
              </label>
              <motion.button
                className="send-btn"
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send message
              </motion.button>
              {/* <p className="contact-small">
                Or write directly: <a className="contact-inline" href={`mailto:${email}`}>{email}</a>
              </p> */}
            </form>

            <div className="contact-side">
              <div className="contact-side__title">Connect</div>
              <div className="contact-links">
                {contactLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    className="contact-link"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.35, delay: 0.35 + index * 0.08 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="contact-link__name">{link.name}</span>
                    {/* <span className="contact-link__hint">{link.hint}</span> */}
                  </motion.a>
                ))}
              </div>

              <div className="contact-orbit" aria-hidden="true">
                <motion.div
                  className="orb orb--1"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="orb orb--2"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="orb orb--3"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact


