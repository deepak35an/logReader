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

        {analyses.map(a => {
          // Safely get the log ID - handle both string IDs and object references
          let logId;
          if (typeof a.logId === 'string') {
            logId = a.logId;
          } else if (typeof a.logId === 'object' && a.logId !== null) {
            // If logId is an object (populated reference), get its _id or id
            logId = a.logId._id || a.logId.id;
          } else {
            // Fallback to other possible fields
            logId = a.log_id || a.log || a._id || a.id;
          }
          
          // Debug: log the analysis object to see what data we have
          console.log('Analysis object:', a, 'Extracted logId:', logId);
          
          return (
            <div key={a._id || a.id} className="bg-white p-3 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <div className="font-medium">{a.logTitle || a.logId || 'Untitled Log'}</div>
                  <div className="text-sm text-gray-500">Category: {a.errorCategory || 'Unknown'}</div>
                </div>
                <div className="text-sm">Confidence: {Math.round((a.confidence || 0) * 100)}%</div>
              </div>

              <div className="mt-2">
                <div className="font-semibold">Suggestions</div>
                <ul className="list-disc ml-5">
                  {(a.suggestions || []).map((s, i) => (<li key={i}>{s}</li>))}
                </ul>
              </div>

              <div className="mt-3 flex gap-2 justify-end">
                {logId && (
                  <Link 
                    to={`/logs/${logId}`} 
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  >
                    View Log
                  </Link>
                )}
                <Link 
                  to={`/analysis/log/${logId || a._id || a.id}`} 
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  View Analysis
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}