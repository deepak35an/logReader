import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Loader from '../components/Loader'

export default function LogDetails() {
  const { id } = useParams()
  const [log, setLog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const res = await api.get(`/logs/${id}`)
        setLog(res.data)
      } catch (e) {
        console.error(e)
        setErr(e.response?.data?.message || e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this log?')) return
    try {
      await api.delete(`/logs/${id}`)
      nav('/logs')
    } catch (e) {
      console.error(e)
      setErr(e.response?.data?.message || e.message)
    }
  }

  if (loading) return <Loader />
  if (err) return <div className="text-red-600">{err}</div>
  if (!log) return <div>Log not found</div>

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">{log.title || 'Log Details'}</h2>
            <div className="text-sm text-gray-500">{new Date(log.createdAt || Date.now()).toLocaleString()}</div>
          </div>
          <div className="space-x-2">
            <Link to={`/recommendations/${log._id || log.id}`} className="px-3 py-1 border rounded">Recommendations</Link>
            {/* <Link to={`/analysis/log/${log._id || log.id}`} className="px-3 py-1 border rounded">Analyze</Link> */}
            <button
              onClick={async () => {
                try {
                  // 1️⃣ CREATE analysis
                  await api.post("/analysis", { logId: log._id });

                  // 2️⃣ GO to analysis details page
                  nav(`/analysis/log/${log._id}`);
                } catch (e) {
                  console.error("ANALYZE ERROR:", e.response?.data || e.message);
                  alert(e.response?.data?.msg || "Failed to analyze log");
                }
              }}
              className="px-3 py-1 border rounded"
            >
              Analyze
            </button>

            <button onClick={handleDelete} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
          </div>
        </div>

        <pre className="mt-4 bg-gray-100 p-3 rounded overflow-auto text-sm whitespace-pre-wrap">{log.content || log.raw || 'No content'}</pre>
      </div>

      {/* Additional metadata */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Metadata</h3>
        <div className="text-sm text-gray-700">
          <div><strong>ID:</strong> {log._id || log.id}</div>
          <div><strong>Source:</strong> {log.source || '-'}</div>
          <div><strong>Severity:</strong> {log.severity || '-'}</div>
        </div>
      </div>
    </div>
  )
}
