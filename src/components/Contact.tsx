import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'

const HANDLE = '@eightiesl'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(HANDLE)
    } catch {
      // Fallback for browsers/contexts without the async clipboard API.
      const field = document.createElement('textarea')
      field.value = HANDLE
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    setCopied(true)
    window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <Section id="contact" title="Find me on Discord">
      <Reveal delay={0.05}>
        <div className="contact-card">
          <p className="contact-note">
            Discord is the only place I respond — no email, no socials.
          </p>
          <p className="contact-handle">{HANDLE}</p>
          <button type="button" className="btn btn-primary" onClick={copyHandle}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'copied' : 'copy'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {copied ? 'Copied' : 'Copy Discord Handle'}
              </motion.span>
            </AnimatePresence>
          </button>
          <p className="copy-status" role="status">
            {copied ? 'Discord handle copied to clipboard.' : ''}
          </p>
        </div>
      </Reveal>
    </Section>
  )
}