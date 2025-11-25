import React, { useState, useContext } from 'react'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'


export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [err, setErr] = useState('')
    const { login } = useContext(AuthContext)
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault()
        setErr('')
        try {
            const res = await api.post('/auth/login', { email, password })
            const token = res.data.token || res.data.accessToken
            if (!token) throw new Error('No token in response')
            login(token)
            nav('/')
        } catch (e) { setErr(e.response?.data?.message || e.message) }
    }


    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">Login</h2>
            {err && <div className="text-red-600 mb-2">{err}</div>}
            <form onSubmit={submit} className="space-y-3">
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
                <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded" />
                <button className="w-full py-2 bg-blue-600 text-white rounded">Login</button>
            </form>
        </div>
    )
}