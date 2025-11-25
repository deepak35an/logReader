import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'
import Loader from '../components/Loader'

export default function Logs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [limit] = useState(20)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const res = await api.get('/logs', { params: { page, limit } })

        if (Array.isArray(res.data)) {
          setLogs(res.data)
          setTotal(res.data.length)
        } else {
          setLogs(res.data.items || [])
          setTotal(res.data.total || (res.data.items || []).length)
        }

      } catch (e) {
        console.error(e)
        setErr(e.response?.data?.message || e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [page, limit])

  if (loading) return <Loader />

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Logs</h1>
        <Link to="/upload" className="px-3 py-1 bg-blue-600 text-white rounded">Upload Log</Link>
      </div>

      {err && <div className="text-red-600 mb-3">{err}</div>}

      {logs.length === 0 ? (
        <div className="bg-white p-4 rounded shadow">No logs found.</div>
      ) : (
        <div className="space-y-3">
          {logs.map(l => (
            <div
              key={l._id}
              className="bg-white p-4 rounded shadow hover:shadow-md transition flex justify-between"
            >
              <div>
                <div className="font-semibold text-lg">
                  {l.title || l.fileName || "Untitled Log"}
                </div>

                <div className="text-sm text-gray-500">
                  {new Date(l.createdAt).toLocaleString()}
                </div>

                <div className="text-gray-600 text-sm mt-1">
                  {l.content?.substring(0, 100) || "No content"}...
                </div>
              </div>

              <div className="flex items-center">
                <Link
                  to={`/logs/${l._id}`}
                  className="px-3 py-1 border rounded"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">Total: {total}</div>

        <div className="space-x-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-2 py-1 border rounded">Prev</button>
          <span className="px-2 py-1">{page}</span>
          <button onClick={() => setPage(p => p + 1)} className="px-2 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
  )
}
