import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Loader from '../components/Loader'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [trends, setTrends] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const [sRes, tRes] = await Promise.all([
          api.get('/dashboard/summary'),
          api.get('/dashboard/trends')
        ])
        setSummary(sRes.data)
        setTrends(tRes.data)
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
      </div>

      {err && <div className="text-red-600">{err}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Total Logs</div>
          <div className="text-2xl font-bold">{summary?.totalLogs ?? '-'}</div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Analyses</div>
          <div className="text-2xl font-bold">{summary?.analyses ?? '-'}</div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Projects</div>
          <div className="text-2xl font-bold">{summary?.projects ?? '-'}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Recent Error Types</h2>
          <ul className="list-disc ml-5">
            {(summary?.topErrorTypes || []).map((t, i) => (
              <li key={i}>{t.type} — {t.count}</li>
            ))}
            {(!summary?.topErrorTypes || summary.topErrorTypes.length === 0) && <li>No data</li>}
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Trends (last 7 days)</h2>
          {trends?.length ? (
            <div className="text-sm text-gray-600">
              {/* Small textual summary — replace with chart lib later */}
              {trends.map((t, i) => (
                <div key={i} className="flex justify-between">
                  <div>{t.date}</div>
                  <div>{t.count}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-500">No trend data</div>
          )}
        </div>
      </div>
    </div>
  )
}
