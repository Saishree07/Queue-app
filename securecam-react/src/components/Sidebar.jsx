import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const adminLinks = [
  { to:'/admin',             icon:'layout-dashboard', label:'Dashboard' },
  { to:'/admin/media',       icon:'photo-video',      label:'All Media' },
  { to:'/admin/users',       icon:'users',            label:'Users' },
  { to:'/admin/departments', icon:'building',         label:'Departments' },
  { to:'/admin/reports',     icon:'chart-bar',        label:'Reports' },
  { to:'/admin/settings',    icon:'settings',         label:'Settings' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <aside style={{ width:'220px', flexShrink:0, background:'var(--ink-2)',
      borderRight:'0.5px solid var(--edge)', display:'flex', flexDirection:'column',
      position:'sticky', top:0, height:'100vh', padding:'0' }}>

      {/* Brand */}
      <div style={{ padding:'24px 20px 20px', borderBottom:'0.5px solid var(--edge)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <div style={{ width:'34px', height:'34px', background:'var(--amber)', borderRadius:'var(--r-sm)',
            display:'flex', alignItems:'center', justifyContent:'center' }}>
            <i className="ti ti-shield-lock" style={{ fontSize:'18px', color:'var(--ink)' }} />
          </div>
          <div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:'15px', letterSpacing:'0.02em' }}>SecureCam</div>
            <div style={{ fontSize:'10px', color:'var(--muted)', fontFamily:'var(--font-mono)' }}>ADMIN PANEL</div>
          </div>
        </div>
      </div>

      {/* User pill */}
      <div style={{ margin:'16px 12px 8px', background:'var(--ink-3)', borderRadius:'var(--r-md)',
        padding:'10px 12px', border:'0.5px solid var(--edge)' }}>
        <div style={{ fontSize:'12px', fontWeight:600, color:'var(--amber)', fontFamily:'var(--font-head)' }}>{user?.username}</div>
        <div style={{ fontSize:'10px', color:'var(--muted)', marginTop:'2px', fontFamily:'var(--font-mono)' }}>Administrator</div>
      </div>

      {/* Nav links */}
      <nav style={{ flex:1, padding:'8px 12px', overflowY:'auto' }}>
        <div style={{ fontSize:'10px', fontWeight:600, color:'var(--muted)', textTransform:'uppercase',
          letterSpacing:'0.08em', padding:'8px 8px 6px', fontFamily:'var(--font-head)' }}>Navigation</div>
        {adminLinks.map(link => (
          <NavLink key={link.to} to={link.to} end={link.to==='/admin'}
            style={({ isActive }) => ({
              display:'flex', alignItems:'center', gap:'10px', padding:'9px 10px',
              borderRadius:'var(--r-sm)', color: isActive ? 'var(--ink)' : 'var(--muted-2)',
              background: isActive ? 'var(--amber)' : 'transparent',
              fontFamily:'var(--font-body)', fontSize:'13px', fontWeight: isActive ? 600 : 400,
              textDecoration:'none', marginBottom:'2px', transition:'all 0.12s',
            })}>
            <i className={`ti ti-${link.icon}`} style={{ fontSize:'17px', flexShrink:0 }} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding:'12px', borderTop:'0.5px solid var(--edge)' }}>
        <button onClick={handleLogout}
          style={{ width:'100%', display:'flex', alignItems:'center', gap:'10px',
            padding:'9px 10px', borderRadius:'var(--r-sm)', background:'none', border:'none',
            color:'var(--muted)', cursor:'pointer', fontSize:'13px', fontFamily:'var(--font-body)',
            transition:'color 0.12s' }}
          onMouseEnter={e => e.currentTarget.style.color='var(--red)'}
          onMouseLeave={e => e.currentTarget.style.color='var(--muted)'}>
          <i className="ti ti-logout" style={{ fontSize:'17px' }} />
          Logout
        </button>
      </div>
    </aside>
  )
}
