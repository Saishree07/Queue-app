import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Spinner } from '../components/UI'
import { MOCK } from '../utils/api'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [showCreds, setShowCreds] = useState(false)
  const { login, setDemoUser }  = useAuth()
  const navigate                = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.')
      return
    }
    setLoading(true)
    try {
      const u = login(username.trim(), password)
      navigate(u.isAdmin ? '/admin' : '/dashboard')
    } catch {
      setError('Invalid Username or Password')
    } finally {
      setLoading(false)
    }
  }

  const demoLogin = (type) => {
    const u = type === 'admin' ? MOCK.admin : MOCK.user
    setDemoUser(u)
    navigate(u.isAdmin ? '/admin' : '/dashboard')
  }

  const quickFill = (u, p) => {
    setUsername(u)
    setPassword(p)
    setError('')
  }

  const QUICK_LOGINS = [
    { label: 'Admin',   username: 'admin',  password: 'Admin@1234', color: '#f5a623' },
    { label: 'VPP_1',   username: 'VPP_1',  password: 'VPP1@pass',  color: '#4a9cf5' },
    { label: 'QA_3',    username: 'QA_3',   password: 'QA3@pass',   color: '#1dbe85' },
    { label: 'PC_2',    username: 'PC_2',   password: 'PC2@pass',   color: '#a78bfa' },
  ]

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'var(--ink)', position:'relative', overflow:'hidden' }}>

      {/* Background grid */}
      <div style={{ position:'absolute', inset:0, opacity:0.03,
        backgroundImage:'linear-gradient(var(--white) 1px, transparent 1px), linear-gradient(90deg, var(--white) 1px, transparent 1px)',
        backgroundSize:'40px 40px', pointerEvents:'none' }} />

      <div style={{ width:'100%', maxWidth:'440px', padding:'1.5rem', position:'relative',
        animation:'fadeUp 0.4s ease both' }}>

        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'32px' }}>
          <div style={{ width:'56px', height:'56px', background:'var(--amber)', borderRadius:'var(--r-lg)',
            display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:'14px' }}>
            <i className="ti ti-shield-lock" style={{ fontSize:'28px', color:'var(--ink)' }} />
          </div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>
            Secure Photo Login
          </h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>Departmental Media Capture System</p>
        </div>

        {/* Login card */}
        <div style={{ background:'var(--ink-2)', border:'0.5px solid var(--edge-2)',
          borderRadius:'var(--r-xl)', padding:'28px' }}>

          {/* Error */}
          {error && (
            <div style={{ background:'var(--red-dim)', border:'0.5px solid var(--red)',
              borderRadius:'var(--r-sm)', padding:'10px 14px', marginBottom:'18px',
              display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#ff8a7a' }}>
              <i className="ti ti-alert-circle" />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom:'14px' }}>
              <label style={{ display:'block', fontSize:'11px', fontWeight:500, color:'var(--muted)',
                textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'6px',
                fontFamily:'var(--font-head)' }}>Username</label>
              <div style={{ position:'relative' }}>
                <i className="ti ti-user" style={{ position:'absolute', left:'11px', top:'50%',
                  transform:'translateY(-50%)', color:'var(--muted)', fontSize:'16px', pointerEvents:'none' }} />
                <input value={username} onChange={e => setUsername(e.target.value)}
                  placeholder="e.g. admin or VPP_1"
                  style={{ width:'100%', padding:'10px 12px 10px 36px', background:'var(--ink-3)',
                    border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)', color:'var(--white)',
                    fontSize:'14px', fontFamily:'var(--font-body)', outline:'none' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e  => e.target.style.borderColor='var(--edge-2)'} />
              </div>
            </div>

            <div style={{ marginBottom:'20px' }}>
              <label style={{ display:'block', fontSize:'11px', fontWeight:500, color:'var(--muted)',
                textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'6px',
                fontFamily:'var(--font-head)' }}>Password</label>
              <div style={{ position:'relative' }}>
                <i className="ti ti-lock" style={{ position:'absolute', left:'11px', top:'50%',
                  transform:'translateY(-50%)', color:'var(--muted)', fontSize:'16px', pointerEvents:'none' }} />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{ width:'100%', padding:'10px 12px 10px 36px', background:'var(--ink-3)',
                    border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)', color:'var(--white)',
                    fontSize:'14px', fontFamily:'var(--font-body)', outline:'none' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e  => e.target.style.borderColor='var(--edge-2)'} />
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ width:'100%', padding:'11px', background:'var(--amber)', border:'none',
                borderRadius:'var(--r-sm)', color:'var(--ink)', fontSize:'14px', fontWeight:600,
                cursor: loading ? 'not-allowed' : 'pointer', fontFamily:'var(--font-body)',
                display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
                opacity: loading ? 0.7 : 1 }}>
              {loading
                ? <><div style={{ width:16, height:16, border:'2px solid rgba(0,0,0,0.2)',
                    borderTop:'2px solid var(--ink)', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} /> Logging in...</>
                : <><i className="ti ti-login" /> Login</>}
            </button>
          </form>

          {/* Quick fill logins */}
          <div style={{ marginTop:'22px', paddingTop:'18px', borderTop:'0.5px solid var(--edge)' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px' }}>
              <p style={{ fontSize:'11px', color:'var(--muted)', textTransform:'uppercase',
                letterSpacing:'0.06em', fontFamily:'var(--font-head)' }}>Quick Login</p>
              <button onClick={() => setShowCreds(v => !v)}
                style={{ background:'none', border:'none', color:'var(--muted)', fontSize:'11px',
                  cursor:'pointer', fontFamily:'var(--font-body)', textDecoration:'underline' }}>
                {showCreds ? 'hide all credentials' : 'show all credentials'}
              </button>
            </div>

            {/* 4 quick-fill buttons */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px', marginBottom:'10px' }}>
              {QUICK_LOGINS.map(q => (
                <button key={q.username} onClick={() => quickFill(q.username, q.password)}
                  style={{ padding:'8px 10px', background:'var(--ink-3)', border:`0.5px solid ${q.color}22`,
                    borderRadius:'var(--r-sm)', color: q.color, fontSize:'12px', cursor:'pointer',
                    fontFamily:'var(--font-mono)', fontWeight:500, textAlign:'left',
                    display:'flex', flexDirection:'column', gap:'2px' }}>
                  <span style={{ fontWeight:600 }}>{q.label}</span>
                  <span style={{ fontSize:'10px', color:'var(--muted)' }}>{q.password}</span>
                </button>
              ))}
            </div>

            {/* All credentials table */}
            {showCreds && (
              <div style={{ background:'var(--ink-3)', borderRadius:'var(--r-md)', padding:'12px',
                maxHeight:'220px', overflowY:'auto', border:'0.5px solid var(--edge)' }}>
                <p style={{ fontSize:'10px', color:'var(--muted)', marginBottom:'8px',
                  textTransform:'uppercase', letterSpacing:'0.05em', fontFamily:'var(--font-head)' }}>
                  All 37 credentials
                </p>
                {[
                  ['admin',      'Admin@1234', 'Admin'],
                  ['VPP_1','VPP1@pass','Vehicle Production Plant'],
                  ['VPP_2','VPP2@pass','Vehicle Production Plant'],
                  ['VPP_3','VPP3@pass','Vehicle Production Plant'],
                  ['VPP_4','VPP4@pass','Vehicle Production Plant'],
                  ['VPP_5','VPP5@pass','Vehicle Production Plant'],
                  ['VPP_6','VPP6@pass','Vehicle Production Plant'],
                  ['PWT_1','PWT1@pass','Powertrain Plant'],
                  ['PWT_2','PWT2@pass','Powertrain Plant'],
                  ['PWT_3','PWT3@pass','Powertrain Plant'],
                  ['PWT_4','PWT4@pass','Powertrain Plant'],
                  ['PC_1','PC1@pass','Production Control'],
                  ['PC_2','PC2@pass','Production Control'],
                  ['PC_3','PC3@pass','Production Control'],
                  ['PC_4','PC4@pass','Production Control'],
                  ['PC_5','PC5@pass','Production Control'],
                  ['ASCM_1','ASCM1@pass','ASCM'],
                  ['ASCM_2','ASCM2@pass','ASCM'],
                  ['QA_1','QA1@pass','Quality Assurance'],
                  ['QA_2','QA2@pass','Quality Assurance'],
                  ['QA_3','QA3@pass','Quality Assurance'],
                  ['QA_4','QA4@pass','Quality Assurance'],
                  ['QA_5','QA5@pass','Quality Assurance'],
                  ['QA_6','QA6@pass','Quality Assurance'],
                  ['VPE_1','VPE1@pass','VPE'],
                  ['VPE_2','VPE2@pass','VPE'],
                  ['VPE_3','VPE3@pass','VPE'],
                  ['VPE_4','VPE4@pass','VPE'],
                  ['VPE_5','VPE5@pass','VPE'],
                  ['PTPE_1','PTPE1@pass','PTPE'],
                  ['PTPE_2','PTPE2@pass','PTPE'],
                  ['PLE_1','PLE1@pass','PLE'],
                  ['PLE_2','PLE2@pass','PLE'],
                  ['ISIT_1','ISIT1@pass','ISIT'],
                  ['GA_1','GA1@pass','GA'],
                  ['OHS_1','OHS1@pass','OHS'],
                  ['SECURITY_1','SEC1@pass','Security'],
                ].map(([u, p, dept]) => (
                  <div key={u} onClick={() => quickFill(u, p)}
                    style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
                      padding:'5px 6px', borderRadius:'4px', cursor:'pointer', marginBottom:'2px' }}
                    onMouseEnter={e => e.currentTarget.style.background='var(--ink-4)'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color:'var(--amber)', fontWeight:600 }}>{u}</span>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'11px', color:'var(--muted)' }}>{p}</span>
                    <span style={{ fontSize:'10px', color:'var(--muted-2)', maxWidth:'120px',
                      overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{dept}</span>
                  </div>
                ))}
              </div>
            )}

            {/* One-click demo */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px', marginTop:'10px' }}>
              <button onClick={() => demoLogin('admin')}
                style={{ padding:'8px', background:'var(--amber-glow)', border:'0.5px solid var(--amber-dim)',
                  borderRadius:'var(--r-sm)', color:'var(--amber)', fontSize:'12px', cursor:'pointer',
                  fontFamily:'var(--font-body)', fontWeight:500 }}>
                <i className="ti ti-shield" style={{ marginRight:'5px' }} />Demo Admin
              </button>
              <button onClick={() => demoLogin('user')}
                style={{ padding:'8px', background:'var(--ink-3)', border:'0.5px solid var(--edge-2)',
                  borderRadius:'var(--r-sm)', color:'var(--muted-2)', fontSize:'12px', cursor:'pointer',
                  fontFamily:'var(--font-body)', fontWeight:500 }}>
                <i className="ti ti-user" style={{ marginRight:'5px' }} />Demo User
              </button>
            </div>
          </div>
        </div>

        <p style={{ textAlign:'center', marginTop:'14px', fontSize:'11px', color:'var(--muted)',
          fontFamily:'var(--font-mono)' }}>
          server: 10.244.101.134:8080 · running offline mode
        </p>
      </div>
    </div>
  )
}
