import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Loader from '../components/Loader'

export default function Admin() {
  const [users, setUsers] = useState([])
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const [uRes, lRes] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/logs')
        ])
        setUsers(uRes.data)
        setLogs(lRes.data)
      } catch (e) {
        console.error(e)
        setErr(e.response?.data?.message || e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const deleteUser = async (id) => {
    if (!window.confirm('Delete user?')) return
    try {
      await api.delete(`/admin/user/${id}`)
      setUsers(u => u.filter(x => x._id !== id))
    } catch (e) {
      console.error(e)
      setErr(e.response?.data?.message || e.message)
    }
  }

  const deleteLog = async (id) => {
    if (!window.confirm('Delete log?')) return
    try {
      await api.delete(`/admin/log/${id}`)
      setLogs(l => l.filter(x => x._id !== id))
    } catch (e) {
      console.error(e)
      setErr(e.response?.data?.message || e.message)
    }
  }

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin</h1>

      {err && <div className="text-red-600">{err}</div>}

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Users</h2>
        <ul className="list-disc ml-5">
          {users.map(u => (
            <li key={u._id || u.id} className="flex items-center justify-between">
              <span>{u.email || u.name}</span>
              <button onClick={() => deleteUser(u._id || u.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Logs</h2>
        <ul className="list-disc ml-5">
          {logs.map(l => (
            <li key={l._id || l.id} className="flex items-center justify-between">
              <span>{l.title || l.filename || l._id}</span>
              <button onClick={() => deleteLog(l._id || l.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
