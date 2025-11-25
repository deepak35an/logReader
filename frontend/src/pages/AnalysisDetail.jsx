import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import Loader from '../components/Loader'

export default function AnalysisDetail() {
  const { logId } = useParams()
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const res = await api.get(`/analysis/log/${logId}`)
        setAnalysis(res.data)
      } catch (e) {
        console.error(e)
        setErr(e.response?.data?.message || e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [logId])

  if (loading) return <Loader />
  if (err) return <div className="text-red-600">{err}</div>
  if (!analysis) return <div>No analysis available for this log.</div>

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold">Analysis for {analysis.logTitle || logId}</h2>
        <div className="text-sm text-gray-500">Category: {analysis.errorCategory} — Confidence: {Math.round((analysis.confidence || 0) * 100)}%</div>

        <div className="mt-3">
          <div className="font-semibold">Possible Causes</div>
          <ul className="list-disc ml-5">{(analysis.possibleCauses || []).map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>

        <div className="mt-3">
          <div className="font-semibold">Suggestions</div>
          <ul className="list-disc ml-5">{(analysis.suggestions || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}
