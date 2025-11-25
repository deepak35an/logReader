import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'

export default function Recommendations() {
  const { logId } = useParams()
  const [recs, setRecs] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setErr('')
      try {
        const res = await api.get(`/recommendations/${logId}`)
        setRecs(res.data)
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
  if (!recs) return <div>No recommendations found.</div>

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-3">Recommendations</h1>

      <div className="bg-white p-4 rounded shadow">
        <div className="font-medium">Category: {recs.errorCategory}</div>

        <div className="mt-2">
          <div className="font-semibold">Possible Causes</div>
          <ul className="list-disc ml-5">{(recs.possibleCauses || []).map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>

        <div className="mt-2">
          <div className="font-semibold">Suggestions</div>
          <ul className="list-disc ml-5">{(recs.suggestions || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}
