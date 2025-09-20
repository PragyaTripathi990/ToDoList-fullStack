import { useEffect, useState } from 'react'
import { TasksApi, Auth } from '../lib/api.js'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '' })
  const [msg, setMsg] = useState('')

  const load = async () => {
    try {
      const { data } = await TasksApi.list()
      setTasks(data)
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Please sign in to view tasks')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const add = async (e) => {
    e.preventDefault()
    try {
      const { data } = await TasksApi.create(form)
      setTasks([data, ...tasks])
      setForm({ title: '', description: '' })
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Error creating task')
    }
  }

  const toggle = async (t) => {
    const updated = { ...t, isDone: !t.isDone }
    const { data } = await TasksApi.update(t._id, { isDone: updated.isDone })
    setTasks(tasks.map(x => x._id === t._id ? data : x))
  }

  const remove = async (id) => {
    await TasksApi.remove(id)
    setTasks(tasks.filter(t => t._id !== id))
  }

  const logout = async () => {
    await Auth.logout()
    setMsg('Logged out')
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h2>Tasks</h2>
      <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Add</button>
        <button type="button" onClick={logout}>Logout</button>
      </form>
      {msg && <div>{msg}</div>}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
        {tasks.map(t => (
          <li key={t._id} style={{ border: '1px solid #ddd', padding: 8, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, textDecoration: t.isDone ? 'line-through' : 'none' }}>{t.title}</div>
              <div style={{ color: '#666' }}>{t.description}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => toggle(t)}>{t.isDone ? 'Undo' : 'Done'}</button>
              <button onClick={() => remove(t._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}


