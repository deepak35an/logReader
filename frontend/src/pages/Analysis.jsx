import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Loader from '../components/Loader'
import { Link } from 'react-router-dom'

export default function Analysis() {
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const res = await api.get('/analysis/all')
        setAnalyses(res.data)
      } catch (e) {
        console.error(e)
        setErr(e.response?.data?.message || e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Analyses</h1>
      </div>

      {err && <div className="text-red-600 mb-3">{err}</div>}

      <div className="space-y-3">
        {analyses.length === 0 && <div className="bg-white p-4 rounded shadow">No analyses found.</div>}

        {analyses.map(a => (
          <div key={a._id || a.id} className="bg-white p-3 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-medium">{a.logTitle || a.logId}</div>
                <div className="text-sm text-gray-500">Category: {a.errorCategory}</div>
              </div>
              <div className="text-sm">Confidence: {Math.round((a.confidence || 0) * 100)}%</div>
            </div>

            <div className="mt-2">
              <div className="font-semibold">Suggestions</div>
              <ul className="list-disc ml-5">
                {(a.suggestions || []).map((s, i) => (<li key={i}>{s}</li>))}
              </ul>
            </div>

            <div className="mt-3 text-right">
              <Link to={`/logs/${a.logId}`} className="px-3 py-1 border rounded mr-2">View Log</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
