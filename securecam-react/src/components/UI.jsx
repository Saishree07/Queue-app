import { useState } from 'react'

/* ── Button ──────────────────────────────────────────── */
export function Btn({ children, variant='primary', size='md', onClick, type='button', disabled, className='' }) {
  const base = {
    display:'inline-flex', alignItems:'center', gap:'6px',
    fontFamily:'var(--font-body)', fontWeight:500, cursor:'pointer',
    border:'none', borderRadius:'var(--r-sm)', transition:'all 0.15s',
  }
  const sizes = { sm:'6px 12px', md:'9px 18px', lg:'12px 24px' }
  const variants = {
    primary:  { background:'var(--amber)',   color:'#0d0e12' },
    danger:   { background:'var(--red)',     color:'#fff' },
    ghost:    { background:'var(--ink-4)',   color:'var(--white)' },
    outline:  { background:'transparent',   color:'var(--muted-2)', border:'0.5px solid var(--edge-2)' },
    success:  { background:'var(--green)',   color:'#0d0e12' },
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}
      style={{ ...base, padding: sizes[size], fontSize: size==='sm'?'12px':'13px',
               opacity: disabled ? 0.45 : 1, ...variants[variant] }}>
      {children}
    </button>
  )
}

/* ── Input ───────────────────────────────────────────── */
export function Input({ label, id, type='text', value, onChange, placeholder, readOnly, icon }) {
  return (
    <div style={{ marginBottom:'16px' }}>
      {label && <label htmlFor={id} style={{ display:'block', fontSize:'11px', fontWeight:500,
        color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'6px',
        fontFamily:'var(--font-head)' }}>{label}</label>}
      <div style={{ position:'relative' }}>
        {icon && <i className={`ti ti-${icon}`} style={{ position:'absolute', left:'12px', top:'50%',
          transform:'translateY(-50%)', color:'var(--muted)', fontSize:'16px', pointerEvents:'none' }} />}
        <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder}
          readOnly={readOnly}
          style={{ width:'100%', padding: icon ? '10px 12px 10px 38px' : '10px 12px',
            background:'var(--ink-3)', border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)',
            color:'var(--white)', fontSize:'14px', fontFamily:'var(--font-body)', outline:'none',
            transition:'border-color 0.15s', cursor: readOnly ? 'not-allowed' : 'text' }}
          onFocus={e => !readOnly && (e.target.style.borderColor='var(--amber)')}
          onBlur={e => e.target.style.borderColor='var(--edge-2)'}
        />
      </div>
    </div>
  )
}

/* ── Select ──────────────────────────────────────────── */
export function Select({ label, id, value, onChange, options, style }) {
  return (
    <div style={{ marginBottom:'16px', ...style }}>
      {label && <label htmlFor={id} style={{ display:'block', fontSize:'11px', fontWeight:500,
        color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:'6px',
        fontFamily:'var(--font-head)' }}>{label}</label>}
      <select id={id} value={value} onChange={onChange}
        style={{ width:'100%', padding:'10px 12px', background:'var(--ink-3)',
          border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)', color:'var(--white)',
          fontSize:'14px', fontFamily:'var(--font-body)', outline:'none' }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

/* ── Card ────────────────────────────────────────────── */
export function Card({ children, style, onClick, hover }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{ background:'var(--ink-2)', border:`0.5px solid ${hovered ? 'var(--amber)' : 'var(--edge)'}`,
        borderRadius:'var(--r-lg)', padding:'20px', transition:'all 0.15s',
        cursor: onClick ? 'pointer' : 'default',
        transform: hovered ? 'translateY(-2px)' : 'none', ...style }}>
      {children}
    </div>
  )
}

/* ── Modal ───────────────────────────────────────────── */
export function Modal({ open, onClose, title, children, width='440px' }) {
  if (!open) return null
  return (
    <div onClick={e => e.target===e.currentTarget && onClose()}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.7)', zIndex:1000,
        display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem',
        animation:'fadeIn 0.2s ease' }}>
      <div style={{ background:'var(--ink-2)', border:'0.5px solid var(--edge-2)',
        borderRadius:'var(--r-xl)', padding:'28px', width:'100%', maxWidth:width,
        animation:'fadeUp 0.25s ease' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
          <h3 style={{ fontFamily:'var(--font-head)', fontSize:'17px', fontWeight:600 }}>{title}</h3>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--muted)',
            cursor:'pointer', fontSize:'20px', lineHeight:1, padding:'4px' }}>
            <i className="ti ti-x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ── Badge ───────────────────────────────────────────── */
export function Badge({ children, color='amber' }) {
  const colors = {
    amber:  { bg:'var(--amber-glow)',  text:'var(--amber)' },
    green:  { bg:'var(--green-dim)',   text:'var(--green)' },
    red:    { bg:'var(--red-dim)',     text:'var(--red)' },
    blue:   { bg:'var(--blue-dim)',    text:'var(--blue)' },
    gray:   { bg:'rgba(255,255,255,0.06)', text:'var(--muted-2)' },
  }
  const c = colors[color] || colors.amber
  return (
    <span style={{ background:c.bg, color:c.text, fontSize:'10px', fontWeight:600,
      padding:'3px 8px', borderRadius:'20px', letterSpacing:'0.04em',
      fontFamily:'var(--font-head)', textTransform:'uppercase' }}>
      {children}
    </span>
  )
}

/* ── StatCard ────────────────────────────────────────── */
export function StatCard({ icon, label, value, sub, color='amber' }) {
  const colors = { amber:'var(--amber)', green:'var(--green)', blue:'var(--blue)', red:'var(--red)' }
  return (
    <Card style={{ padding:'18px 20px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
        <div style={{ width:'34px', height:'34px', borderRadius:'var(--r-sm)',
          background: color==='amber' ? 'var(--amber-glow)' : color==='green' ? 'var(--green-dim)' : 'var(--blue-dim)',
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <i className={`ti ti-${icon}`} style={{ fontSize:'18px', color: colors[color] || colors.amber }} />
        </div>
        <span style={{ fontSize:'11px', fontWeight:500, color:'var(--muted)', textTransform:'uppercase',
          letterSpacing:'0.06em', fontFamily:'var(--font-head)' }}>{label}</span>
      </div>
      <div style={{ fontSize:'28px', fontWeight:700, fontFamily:'var(--font-head)', color:'var(--white)', lineHeight:1 }}>{value}</div>
      {sub && <div style={{ fontSize:'11px', color:'var(--muted)', marginTop:'4px' }}>{sub}</div>}
    </Card>
  )
}

/* ── ProgressBar ─────────────────────────────────────── */
export function ProgressBar({ value, max, color='var(--amber)' }) {
  const pct = Math.min(100, max > 0 ? (value/max)*100 : 0)
  return (
    <div style={{ height:'4px', background:'var(--ink-4)', borderRadius:'99px', overflow:'hidden' }}>
      <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:'99px', transition:'width 0.4s' }} />
    </div>
  )
}

/* ── Toast ───────────────────────────────────────────── */
export function Toast({ message, type='success', onClose }) {
  const colors = { success: 'var(--green)', error: 'var(--red)', info: 'var(--blue)' }
  return (
    <div style={{ position:'fixed', bottom:'24px', right:'24px', zIndex:2000,
      background:'var(--ink-3)', border:`0.5px solid ${colors[type]}`,
      borderRadius:'var(--r-lg)', padding:'14px 18px', display:'flex', alignItems:'center',
      gap:'12px', maxWidth:'360px', animation:'fadeUp 0.3s ease', boxShadow:'var(--shadow)' }}>
      <i className={`ti ti-${type==='success'?'check':'alert-circle'}`}
        style={{ fontSize:'18px', color: colors[type] }} />
      <span style={{ fontSize:'13px', flex:1 }}>{message}</span>
      <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer' }}>
        <i className="ti ti-x" />
      </button>
    </div>
  )
}

/* ── Spinner ─────────────────────────────────────────── */
export function Spinner({ size=20 }) {
  return (
    <div style={{ width:size, height:size, border:`2px solid var(--ink-4)`,
      borderTop:`2px solid var(--amber)`, borderRadius:'50%',
      animation:'spin 0.7s linear infinite' }} />
  )
}

/* ── Empty State ─────────────────────────────────────── */
export function Empty({ icon='photo', title, desc }) {
  return (
    <div style={{ textAlign:'center', padding:'4rem 2rem' }}>
      <i className={`ti ti-${icon}`} style={{ fontSize:'48px', color:'var(--ink-5)', display:'block', marginBottom:'16px' }} />
      <p style={{ fontFamily:'var(--font-head)', fontWeight:600, marginBottom:'6px' }}>{title}</p>
      <p style={{ color:'var(--muted)', fontSize:'13px' }}>{desc}</p>
    </div>
  )
}
