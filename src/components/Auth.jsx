
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Auth() {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSignUp, setIsSignUp] = useState(false)
    const [message, setMessage] = useState('')

    const handleAuth = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            if (isSignUp) {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                })
                if (error) throw error

                if (data.session) {
                    // Session exists, App.jsx listener will handle redirect
                } else if (data.user && !data.session) {
                    setMessage('Success! Please check your email to verify your account.')
                }
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })
                if (error) throw error
            }
        } catch (error) {
            if (error.message.includes('rate_limit') || error.code === 'over_email_send_rate_limit') {
                setMessage('Too many requests. Please wait a minute or disable "Confirm Email" in Supabase for development.')
            } else {
                setMessage(error.message)
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem' }}>
                {isSignUp ? 'Sign up to manage your tasks' : 'Log in to continue'}
            </p>

            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label className="sr-only" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="sr-only" htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {message && <div style={{ color: message.includes('success') ? 'var(--color-primary)' : 'var(--color-danger)', fontSize: '0.9em' }}>{message}</div>}

                <button type="submit" className="primary" disabled={loading}>
                    {loading ? 'Loading...' : (isSignUp ? 'Sign Up' : 'Log In')}
                </button>
            </form>

            <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9em' }}>
                <button
                    onClick={() => { setIsSignUp(!isSignUp); setMessage('') }}
                    style={{ background: 'none', border: 'none', color: 'var(--color-primary)', textDecoration: 'underline', padding: 0, boxShadow: 'none' }}
                >
                    {isSignUp ? 'Already have an account? Log in' : "Don't have an account? Sign up"}
                </button>
            </div>
        </div>
    )
}
