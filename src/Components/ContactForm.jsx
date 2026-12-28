import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { EMAIL } from '../content'

const SERVICE = 'service_o8rham6'
const TEMPLATE = 'template_0p6socp'
const PUBLIC_KEY = 'WioPXB_QNWx3evKvt'
const empty = { name: '', email: '', message: '' }

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  const set = (field) => (e) => {
    setValues({ ...values, [field]: e.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(SERVICE, TEMPLATE, {
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        message: values.message.trim(),
        to_email: EMAIL,
      }, PUBLIC_KEY)
      setValues(empty)
      setStatus('sent')
    } catch (error) {
      console.error('Message was not sent:', error)
      setStatus('failed')
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="contact-name">Name and surname</label>
      <input id="contact-name" autoComplete="name" required pattern=".*\S.*" value={values.name} onChange={set('name')} />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" type="email" autoComplete="email" required value={values.email} onChange={set('email')} />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" rows={5} required value={values.message} onChange={set('message')} />
      <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
      <p role="status" className={`form-status is-${status}`}>
        {status === 'sent' && 'Message sent.'}
        {status === 'failed' && <>The message was not sent. Try again, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
      </p>
    </form>
  )
}
