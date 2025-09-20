import { useState } from 'react'
import { Auth } from '../lib/api.js'

export default function Signin({ onAuthed }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await Auth.signin(form)
      setMsg('Signed in!')
      onAuthed?.()
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error')
    }
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8 }}>
      <h2>Sign In</h2>
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Sign in</button>
      {msg && <div>{msg}</div>}
    </form>
  )
}


