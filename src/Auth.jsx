import { useState } from 'react'
import { supabase } from './lib/supabase'
export default function Auth() {
  const [mode, setMode] = useState('in'), [email, setEmail] = useState(''), [pw, setPw] = useState('')
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  async function submit(ev) {
    ev.preventDefault(); setBusy(true); setMsg('')
    const { error } = mode === 'in'
      ? await supabase.auth.signInWithPassword({ email, password: pw })
      : await supabase.auth.signUp({ email, password: pw })
    setBusy(false)
    if (error) setMsg(error.message)
    else if (mode === 'up') setMsg('Check your email to confirm your account, then sign in.')
  }
  return (
    <div className="auth">
      <h2>{mode === 'in' ? 'Sign in' : 'Create your account'}</h2>
      <p className="mu">Build a CV in the format your application needs. Free for everyone.</p>
      <form onSubmit={submit}>
        <label className="f">Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="f">Password<input type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} /></label>
        <button className="pri" disabled={busy}>{mode === 'in' ? 'Sign in' : 'Create account'}</button>
      </form>
      {msg && <p role="alert" className="msg">{msg}</p>}
      <button className="link" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg('') }}>
        {mode === 'in' ? 'New here? Create an account' : 'Already have an account? Sign in'}
      </button>
    </div>
  )
}
