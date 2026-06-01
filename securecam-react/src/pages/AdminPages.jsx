import { useState } from 'react'
import { Card, Btn, Badge, Modal, Input, Select, StatCard, ProgressBar, Toast, Empty } from '../components/UI'
import { formatBytes, formatDate, MOCK } from '../utils/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

/* ══════════════════════════════════════════════
   ADMIN USERS PAGE
   ══════════════════════════════════════════════ */
export function AdminUsers() {
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})
  const [toast, setToast] = useState(null)
  const [search,setSearch]= useState('')
  const f = k => e => setForm(p=>({...p,[k]:e.target.value}))
  const showToast = (msg,type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000) }

  const users = MOCK.users.filter(u =>
    !search || u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>User Management</h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>36 department users + 1 admin</p>
        </div>
        <div style={{ display:'flex', gap:'8px' }}>
          <Btn variant='ghost' size='sm' onClick={()=>setModal('resetPw')}><i className="ti ti-key" /> Reset Password</Btn>
          <Btn size='sm' onClick={()=>setModal('addUser')}><i className="ti ti-user-plus" /> Add User</Btn>
        </div>
      </div>

      {/* Search */}
      <div style={{ position:'relative', marginBottom:'16px', maxWidth:'360px' }}>
        <i className="ti ti-search" style={{ position:'absolute', left:'10px', top:'50%',
          transform:'translateY(-50%)', color:'var(--muted)', fontSize:'15px' }} />
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search users..."
          style={{ width:'100%', padding:'8px 10px 8px 32px', background:'var(--ink-2)',
            border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)', color:'var(--white)',
            fontSize:'13px', fontFamily:'var(--font-body)', outline:'none' }} />
      </div>

      <Card style={{ padding:0, overflow:'hidden' }}>
        <div style={{ padding:'14px 20px', borderBottom:'0.5px solid var(--edge)',
          display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontFamily:'var(--font-head)', fontWeight:600, fontSize:'14px' }}>
            All Users ({users.length})
          </span>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'var(--ink-3)' }}>
                {['Username','Department','Folder Path','Role','Created','Actions'].map(h => (
                  <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:'10px',
                    fontWeight:600, color:'var(--muted)', textTransform:'uppercase',
                    letterSpacing:'0.06em', fontFamily:'var(--font-head)', whiteSpace:'nowrap',
                    borderBottom:'0.5px solid var(--edge)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u,i) => (
                <tr key={u.id} style={{ borderBottom:'0.5px solid var(--edge)',
                  background: i%2===0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                  <td style={{ padding:'11px 16px', fontSize:'13px', fontWeight:600, fontFamily:'var(--font-mono)', color:'var(--amber)' }}>{u.username}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', color:'var(--muted-2)' }}>{u.department}</td>
                  <td style={{ padding:'11px 16px', fontSize:'10px', color:'var(--muted)', fontFamily:'var(--font-mono)', maxWidth:'180px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{u.folder_path}</td>
                  <td style={{ padding:'11px 16px' }}><Badge color={u.is_admin?'amber':'gray'}>{u.is_admin?'Admin':'User'}</Badge></td>
                  <td style={{ padding:'11px 16px', fontSize:'11px', color:'var(--muted)', fontFamily:'var(--font-mono)' }}>{formatDate(u.created_at)}</td>
                  <td style={{ padding:'11px 16px' }}>
                    <div style={{ display:'flex', gap:'4px' }}>
                      <button onClick={()=>{setForm({rpuser:u.username});setModal('resetPw')}}
                        style={{ padding:'4px 8px', background:'var(--blue-dim)', border:'none',
                          borderRadius:'4px', color:'var(--blue)', fontSize:'10px', cursor:'pointer', fontFamily:'var(--font-body)' }}>
                        Reset PW
                      </button>
                      {!u.is_admin && (
                        <button onClick={()=>showToast(`User ${u.username} deleted`,'error')}
                          style={{ padding:'4px 8px', background:'var(--red-dim)', border:'none',
                            borderRadius:'4px', color:'var(--red)', fontSize:'10px', cursor:'pointer', fontFamily:'var(--font-body)' }}>
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={modal==='addUser'} onClose={()=>setModal(null)} title="Add New User">
        <Input label="Username" id="nu" value={form.nu||''} onChange={f('nu')} placeholder="e.g. VPP_7" icon="user" />
        <Input label="Password" id="np" type="password" value={form.np||''} onChange={f('np')} placeholder="Initial password" icon="lock" />
        <Select label="Department" id="nd" value={form.nd||'1'} onChange={f('nd')}
          options={MOCK.departments.map(d=>({value:String(d.id),label:d.name}))} />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('User created');setModal(null)}}>Create User</Btn>
        </div>
      </Modal>

      <Modal open={modal==='resetPw'} onClose={()=>setModal(null)} title="Reset Password">
        <Input label="Username" id="rpu" value={form.rpuser||''} onChange={f('rpuser')} icon="user" readOnly={!!form.rpuser} />
        <Input label="New Password" id="rpp" type="password" value={form.rppass||''} onChange={f('rppass')} placeholder="New password" icon="lock" />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end' }}>
          <Btn variant='outline' onClick={()=>{setModal(null);setForm({})}}>Cancel</Btn>
          <Btn onClick={()=>{showToast('Password reset successfully');setModal(null);setForm({})}}>Reset</Btn>
        </div>
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)} />}
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN DEPARTMENTS PAGE
   ══════════════════════════════════════════════ */
export function AdminDepartments() {
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})
  const [toast, setToast] = useState(null)
  const f = k => e => setForm(p=>({...p,[k]:e.target.value}))
  const showToast = (msg,type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000) }

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>Departments</h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>12 departments across the facility</p>
        </div>
        <Btn size='sm' onClick={()=>setModal('add')}><i className="ti ti-building-plus" /> Add Department</Btn>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'12px' }}>
        {MOCK.departments.map((d,i) => {
          const totalSize = MOCK.departments.reduce((s,x)=>s+x.total_size_bytes,0)
          return (
            <Card key={d.id} hover style={{ padding:'18px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'14px' }}>
                <div style={{ width:'36px', height:'36px', background:'var(--amber-glow)',
                  borderRadius:'var(--r-sm)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <i className="ti ti-folder" style={{ color:'var(--amber)', fontSize:'18px' }} />
                </div>
                <div>
                  <div style={{ fontSize:'13px', fontWeight:600, fontFamily:'var(--font-head)' }}>{d.name}</div>
                  <div style={{ fontSize:'11px', color:'var(--muted)' }}>{d.user_count} users</div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'12px' }}>
                {[['Files', d.total_files],['Size', formatBytes(d.total_size_bytes)]].map(([k,v]) => (
                  <div key={k} style={{ background:'var(--ink-3)', borderRadius:'var(--r-sm)', padding:'8px' }}>
                    <div style={{ fontSize:'10px', color:'var(--muted)', marginBottom:'2px' }}>{k}</div>
                    <div style={{ fontSize:'13px', fontWeight:600, fontFamily:'var(--font-mono)' }}>{v}</div>
                  </div>
                ))}
              </div>
              <ProgressBar value={d.total_size_bytes} max={totalSize} />
              <div style={{ display:'flex', gap:'6px', marginTop:'12px' }}>
                <Btn variant='ghost' size='sm' style={{ flex:1, justifyContent:'center' }}>Manage</Btn>
                <Btn variant='danger' size='sm' onClick={()=>showToast(`${d.name} deleted`,'error')}>
                  <i className="ti ti-trash" />
                </Btn>
              </div>
            </Card>
          )
        })}
      </div>

      <Modal open={modal==='add'} onClose={()=>setModal(null)} title="Add New Department">
        <Input label="Department Name" id="dn" value={form.dn||''} onChange={f('dn')} placeholder="e.g. Paint Shop" icon="building" />
        <div style={{ background:'var(--ink-3)', borderRadius:'var(--r-sm)', padding:'10px 12px', marginBottom:'12px', fontSize:'12px', color:'var(--muted)' }}>
          <i className="ti ti-info-circle" style={{ marginRight:'6px', color:'var(--blue)' }} />
          Folder will be created at: <span style={{ fontFamily:'var(--font-mono)', color:'var(--amber)' }}>G:\Overall Image Updated\{form.dn||'...'}</span>
        </div>
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('Department created');setModal(null);setForm({})}}>Create</Btn>
        </div>
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)} />}
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN REPORTS PAGE
   ══════════════════════════════════════════════ */
export function AdminReports() {
  const depts     = MOCK.departments
  const totalFiles= depts.reduce((s,d)=>s+d.total_files,0)
  const totalSize = depts.reduce((s,d)=>s+d.total_size_bytes,0)

  const pieData = depts.slice(0,6).map(d => ({ name: d.name.split(' ')[0], value: d.total_files }))
  const PCOLS   = ['#f5a623','#1dbe85','#4a9cf5','#e8511a','#a78bfa','#6b7280']

  const barData = depts.map(d => ({
    name:   d.name.length > 12 ? d.name.substring(0,10)+'…' : d.name,
    images: Math.round(d.total_files * 0.85),
    videos: Math.round(d.total_files * 0.15),
  }))

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>Reports</h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>Department-wise upload statistics</p>
        </div>
        <Btn size='sm'><i className="ti ti-download" /> Export CSV</Btn>
      </div>

      {/* Summary cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'24px' }}>
        <StatCard icon='photo'    label='Total Images' value={Math.round(totalFiles*0.85).toLocaleString()} color='amber' />
        <StatCard icon='video'    label='Total Videos' value={Math.round(totalFiles*0.15).toLocaleString()} color='blue' />
        <StatCard icon='database' label='Total Storage' value={formatBytes(totalSize)} color='green' />
      </div>

      {/* Charts */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginBottom:'24px' }}>
        <Card>
          <h3 style={{ fontFamily:'var(--font-head)', fontSize:'13px', fontWeight:600, marginBottom:'16px',
            color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.06em' }}>Images vs Videos by Dept</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={10}>
              <XAxis dataKey="name" tick={{ fill:'var(--muted)', fontSize:9, fontFamily:'var(--font-mono)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'var(--muted)', fontSize:9 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:'var(--ink-3)', border:'0.5px solid var(--edge-2)', borderRadius:'8px', fontSize:'12px' }} />
              <Bar dataKey="images" fill="var(--amber)" radius={[3,3,0,0]} />
              <Bar dataKey="videos" fill="var(--blue)"  radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 style={{ fontFamily:'var(--font-head)', fontSize:'13px', fontWeight:600, marginBottom:'16px',
            color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.06em' }}>File Share by Dept</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {pieData.map((_,i) => <Cell key={i} fill={PCOLS[i%PCOLS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background:'var(--ink-3)', border:'0.5px solid var(--edge-2)', borderRadius:'8px', fontSize:'12px' }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize:'11px', color:'var(--muted)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Table */}
      <Card style={{ padding:0, overflow:'hidden' }}>
        <div style={{ padding:'14px 20px', borderBottom:'0.5px solid var(--edge)' }}>
          <span style={{ fontFamily:'var(--font-head)', fontWeight:600, fontSize:'14px' }}>Department Summary</span>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'var(--ink-3)' }}>
                {['Department','Users','Images','Videos','Total Files','Storage','Usage'].map(h=>(
                  <th key={h} style={{ padding:'10px 16px', textAlign:'left', fontSize:'10px',
                    fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.06em',
                    fontFamily:'var(--font-head)', borderBottom:'0.5px solid var(--edge)', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {depts.map((d,i) => (
                <tr key={d.id} style={{ borderBottom:'0.5px solid var(--edge)',
                  background: i%2===0?'transparent':'rgba(255,255,255,0.01)' }}>
                  <td style={{ padding:'11px 16px', fontSize:'13px', fontWeight:600 }}>{d.name}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', color:'var(--muted-2)' }}>{d.user_count}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', fontFamily:'var(--font-mono)' }}>{Math.round(d.total_files*0.85)}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', fontFamily:'var(--font-mono)' }}>{Math.round(d.total_files*0.15)}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', fontFamily:'var(--font-mono)', color:'var(--amber)' }}>{d.total_files}</td>
                  <td style={{ padding:'11px 16px', fontSize:'12px', fontFamily:'var(--font-mono)' }}>{formatBytes(d.total_size_bytes)}</td>
                  <td style={{ padding:'11px 16px', minWidth:'100px' }}>
                    <ProgressBar value={d.total_size_bytes} max={totalSize} />
                  </td>
                </tr>
              ))}
              <tr style={{ background:'var(--ink-3)', borderTop:'1px solid var(--edge-2)' }}>
                <td style={{ padding:'11px 16px', fontSize:'13px', fontWeight:700, fontFamily:'var(--font-head)' }}>TOTAL</td>
                <td style={{ padding:'11px 16px', fontSize:'12px', fontWeight:600 }}>36</td>
                <td style={{ padding:'11px 16px', fontSize:'12px', fontWeight:600, fontFamily:'var(--font-mono)' }}>{Math.round(totalFiles*0.85).toLocaleString()}</td>
                <td style={{ padding:'11px 16px', fontSize:'12px', fontWeight:600, fontFamily:'var(--font-mono)' }}>{Math.round(totalFiles*0.15).toLocaleString()}</td>
                <td style={{ padding:'11px 16px', fontSize:'12px', fontWeight:600, color:'var(--amber)', fontFamily:'var(--font-mono)' }}>{totalFiles.toLocaleString()}</td>
                <td style={{ padding:'11px 16px', fontSize:'12px', fontWeight:600, fontFamily:'var(--font-mono)' }}>{formatBytes(totalSize)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

/* ══════════════════════════════════════════════
   ADMIN SETTINGS PAGE
   ══════════════════════════════════════════════ */
export function AdminSettings() {
  const [imgMB,   setImgMB]   = useState('50')
  const [vidSec,  setVidSec]  = useState('180')
  const [scope,   setScope]   = useState('global')
  const [scopeVal,setScopeVal]= useState('')
  const [toast,   setToast]   = useState(null)
  const showToast = (msg,type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000) }

  const configRows = [
    ['Server IP',   '10.244.101.134'],
    ['Port',        '8080'],
    ['Protocol',    'HTTPS / FTPS'],
    ['Root Folder', 'G:\\Overall Image Updated'],
    ['Database',    'SQL Server — SecureCamDB'],
  ]

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1, maxWidth:'680px' }}>
      <div style={{ marginBottom:'28px' }}>
        <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>Settings</h1>
        <p style={{ color:'var(--muted)', fontSize:'13px' }}>File size limits and server configuration</p>
      </div>

      {/* File limits card */}
      <Card style={{ marginBottom:'16px' }}>
        <h3 style={{ fontFamily:'var(--font-head)', fontSize:'15px', fontWeight:600, marginBottom:'4px' }}>File Size Limits</h3>
        <p style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'20px' }}>
          Changes apply immediately to all apps without developer support.
        </p>
        <Input label="Max Image Size (MB)" id="imgmb" value={imgMB} onChange={e=>setImgMB(e.target.value)} icon="photo" />
        <Input label="Max Video Duration (seconds)" id="vidsec" value={vidSec} onChange={e=>setVidSec(e.target.value)} icon="video" />
        <Select label="Apply To" id="scope" value={scope} onChange={e=>setScope(e.target.value)}
          options={[{value:'global',label:'All Users (Global)'},{value:'department',label:'Per Department'},{value:'user',label:'Per User'}]} />
        {scope !== 'global' && (
          <Input label={scope==='department'?'Department Name':'Username'} id="sv"
            value={scopeVal} onChange={e=>setScopeVal(e.target.value)}
            placeholder={scope==='department'?'e.g. Quality Assurance':'e.g. QA_1'} icon="tag" />
        )}
        <Btn onClick={()=>showToast('Limits saved successfully')}>
          <i className="ti ti-device-floppy" /> Save Limits
        </Btn>
      </Card>

      {/* Server config card */}
      <Card>
        <h3 style={{ fontFamily:'var(--font-head)', fontSize:'15px', fontWeight:600, marginBottom:'16px' }}>Server Configuration</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:'1px', borderRadius:'var(--r-md)', overflow:'hidden', border:'0.5px solid var(--edge)' }}>
          {configRows.map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
              padding:'11px 14px', background:'var(--ink-3)', borderBottom:'0.5px solid var(--edge)' }}>
              <span style={{ fontSize:'12px', color:'var(--muted)', fontFamily:'var(--font-head)', fontWeight:500 }}>{k}</span>
              <span style={{ fontSize:'12px', fontFamily:'var(--font-mono)', color:'var(--amber)', background:'var(--amber-glow)',
                padding:'2px 8px', borderRadius:'4px' }}>{v}</span>
            </div>
          ))}
        </div>
      </Card>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)} />}
    </div>
  )
}
