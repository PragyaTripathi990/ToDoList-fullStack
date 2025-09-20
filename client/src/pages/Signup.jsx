import { useState } from 'react'
import { Auth } from '../lib/api.js'

export default function Signup({ onAuthed }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await Auth.signup(form)
      setMsg('Signed up!')
      onAuthed?.()
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error')
    }
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8 }}>
      <h2>Sign Up</h2>
      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Create account</button>
      {msg && <div>{msg}</div>}
    </form>
  )
}


