import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'


export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const [err, setErr] = useState('')
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault(); setErr('')
        try {
            await api.post('/auth/register', form)
            nav('/login')
        } catch (e) { setErr(e.response?.data?.message || e.message) }
    }


    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">Register</h2>
            {err && <div className="text-red-600 mb-2">{err}</div>}
            <form onSubmit={submit} className="space-y-3">
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-2 border rounded" />
                <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-2 border rounded" />
                <input value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} type="password" placeholder="Password" className="w-full p-2 border rounded" />
                <button className="w-full py-2 bg-green-600 text-white rounded">Register</button>
            </form>
        </div>
    )
}