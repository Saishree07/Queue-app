import { useState } from 'react'
import { StatCard, Card, ProgressBar, Badge, Btn, Modal, Input, Select, Toast } from '../components/UI'
import { formatBytes, MOCK } from '../utils/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function AdminDashboard() {
  const depts      = MOCK.departments
  const totalFiles = depts.reduce((s,d) => s + d.total_files, 0)
  const totalSize  = depts.reduce((s,d) => s + d.total_size_bytes, 0)
  const [modal, setModal]   = useState(null) // 'addDept'|'addUser'|'resetPw'|'fileSize'
  const [toast, setToast]   = useState(null)
  const [form, setForm]     = useState({})

  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000) }
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const chartData = depts.slice(0,8).map(d => ({
    name: d.name.split(' ').map(w=>w[0]).join('').slice(0,4),
    files: d.total_files,
    size: Math.round(d.total_size_bytes / 1024 / 1024 / 1024),
  }))

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1 }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'28px' }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>Dashboard</h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>12 departments · 36 users · Windows File Server</p>
        </div>
        <div style={{ display:'flex', gap:'8px' }}>
          <Btn variant='ghost' size='sm' onClick={() => setModal('addDept')}>
            <i className="ti ti-building-plus" /> Add Dept
          </Btn>
          <Btn variant='ghost' size='sm' onClick={() => setModal('addUser')}>
            <i className="ti ti-user-plus" /> Add User
          </Btn>
          <Btn size='sm' onClick={() => setModal('fileSize')}>
            <i className="ti ti-settings" /> File Limits
          </Btn>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'12px', marginBottom:'24px' }}>
        <StatCard icon='users'      label='Total Users'  value='36'              sub='+1 Admin'           color='amber' />
        <StatCard icon='building'   label='Departments'  value='12'              sub='All active'          color='blue' />
        <StatCard icon='photo'      label='Total Files'  value={totalFiles.toLocaleString()} sub='Today: 142' color='green' />
        <StatCard icon='database'   label='Storage Used' value={formatBytes(totalSize)} sub='Across all depts' color='amber' />
      </div>

      {/* Quick Action Row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'8px', marginBottom:'24px' }}>
        {[
          { icon:'building-plus', label:'Add New Department', action:'addDept', color:'var(--amber)' },
          { icon:'user-plus',     label:'Add New User',       action:'addUser', color:'var(--green)' },
          { icon:'key',           label:'Reset Password',     action:'resetPw', color:'var(--blue)' },
          { icon:'trash',         label:'Delete Department',  action:'delDept', color:'var(--red)' },
          { icon:'user-minus',    label:'Delete User',        action:'delUser', color:'var(--red)' },
          { icon:'adjustments',   label:'Set File Size Limit',action:'fileSize', color:'var(--amber)' },
        ].map(a => (
          <button key={a.action} onClick={() => setModal(a.action)}
            style={{ display:'flex', alignItems:'center', gap:'10px', padding:'12px 14px',
              background:'var(--ink-3)', border:'0.5px solid var(--edge)', borderRadius:'var(--r-md)',
              color:'var(--muted-2)', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:'12px',
              fontWeight:500, transition:'all 0.15s', textAlign:'left' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = a.color; e.currentTarget.style.color = a.color }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--edge)'; e.currentTarget.style.color = 'var(--muted-2)' }}>
            <i className={`ti ti-${a.icon}`} style={{ fontSize:'18px' }} />
            {a.label}
          </button>
        ))}
      </div>

      {/* Chart + Dept Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginBottom:'24px' }}>

        {/* Bar chart */}
        <Card>
          <h3 style={{ fontFamily:'var(--font-head)', fontSize:'14px', fontWeight:600, marginBottom:'16px',
            color:'var(--muted-2)', textTransform:'uppercase', letterSpacing:'0.06em' }}>Files by Department</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barSize={18}>
              <XAxis dataKey="name" tick={{ fill:'var(--muted)', fontSize:10, fontFamily:'var(--font-mono)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'var(--muted)', fontSize:10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:'var(--ink-3)', border:'0.5px solid var(--edge-2)', borderRadius:'8px',
                fontSize:'12px', fontFamily:'var(--font-body)', color:'var(--white)' }} cursor={{ fill:'rgba(245,166,35,0.05)' }} />
              <Bar dataKey="files" radius={[4,4,0,0]}>
                {chartData.map((_, i) => <Cell key={i} fill={i===0?'var(--amber)':'var(--ink-5)'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Department summary */}
        <Card>
          <h3 style={{ fontFamily:'var(--font-head)', fontSize:'14px', fontWeight:600, marginBottom:'16px',
            color:'var(--muted-2)', textTransform:'uppercase', letterSpacing:'0.06em' }}>Storage Distribution</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {depts.slice(0,6).map(d => (
              <div key={d.id}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
                  <span style={{ fontSize:'12px', color:'var(--muted-2)' }}>{d.name}</span>
                  <span style={{ fontSize:'11px', color:'var(--muted)', fontFamily:'var(--font-mono)' }}>
                    {formatBytes(d.total_size_bytes)}
                  </span>
                </div>
                <ProgressBar value={d.total_size_bytes} max={totalSize} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Department Cards */}
      <h2 style={{ fontFamily:'var(--font-head)', fontSize:'15px', fontWeight:600, marginBottom:'14px',
        color:'var(--muted-2)', textTransform:'uppercase', letterSpacing:'0.06em' }}>All Departments</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'10px' }}>
        {depts.map((d,i) => (
          <Card key={d.id} hover style={{ padding:'14px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'10px' }}>
              <div style={{ width:'30px', height:'30px', background:'var(--ink-4)', borderRadius:'var(--r-sm)',
                display:'flex', alignItems:'center', justifyContent:'center' }}>
                <i className="ti ti-folder" style={{ color:'var(--amber)', fontSize:'15px' }} />
              </div>
              <div>
                <div style={{ fontSize:'12px', fontWeight:600, lineHeight:1.3 }}>{d.name}</div>
                <div style={{ fontSize:'10px', color:'var(--muted)' }}>{d.user_count} users</div>
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
              <span style={{ fontSize:'11px', color:'var(--muted)' }}>Files</span>
              <span style={{ fontSize:'11px', fontFamily:'var(--font-mono)', color:'var(--white)' }}>{d.total_files}</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
              <span style={{ fontSize:'11px', color:'var(--muted)' }}>Size</span>
              <span style={{ fontSize:'11px', fontFamily:'var(--font-mono)', color:'var(--white)' }}>{formatBytes(d.total_size_bytes)}</span>
            </div>
            <ProgressBar value={d.total_size_bytes} max={totalSize} color={i===4?'var(--green)':'var(--amber)'} />
          </Card>
        ))}
      </div>

      {/* ── Modals ── */}
      <Modal open={modal==='addDept'} onClose={()=>setModal(null)} title="Add New Department">
        <Input label="Department Name" id="dname" value={form.dname||''} onChange={f('dname')} placeholder="e.g. Paint Shop" icon="building" />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end', marginTop:'8px' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('Department created (connect backend to save)');setModal(null)}}>Create Department</Btn>
        </div>
      </Modal>

      <Modal open={modal==='addUser'} onClose={()=>setModal(null)} title="Add New User">
        <Input label="Username"   id="uname" value={form.uname||''}  onChange={f('uname')}  placeholder="e.g. VPP_7" icon="user" />
        <Input label="Password"   id="upass" type="password" value={form.upass||''} onChange={f('upass')} placeholder="Initial password" icon="lock" />
        <Select label="Department" id="udept" value={form.udept||'1'} onChange={f('udept')}
          options={MOCK.departments.map(d=>({ value:String(d.id), label:d.name }))} />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end', marginTop:'8px' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('User created (connect backend to save)');setModal(null)}}>Create User</Btn>
        </div>
      </Modal>

      <Modal open={modal==='resetPw'} onClose={()=>setModal(null)} title="Reset User Password">
        <Input label="Username"    id="rpuser" value={form.rpuser||''} onChange={f('rpuser')} placeholder="Username" icon="user" />
        <Input label="New Password" id="rppass" type="password" value={form.rppass||''} onChange={f('rppass')} placeholder="New password" icon="lock" />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end', marginTop:'8px' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('Password reset (connect backend to save)');setModal(null)}}>Reset Password</Btn>
        </div>
      </Modal>

      <Modal open={modal==='fileSize'} onClose={()=>setModal(null)} title="Set File Size Limits">
        <Input label="Max Image Size (MB)"         id="imgmb"  value={form.imgmb||'50'}  onChange={f('imgmb')}  icon="photo" />
        <Input label="Max Video Duration (seconds)" id="vidsec" value={form.vidsec||'180'} onChange={f('vidsec')} icon="video" />
        <Select label="Apply To" id="scope" value={form.scope||'global'} onChange={f('scope')}
          options={[{value:'global',label:'All Users (Global)'},{value:'department',label:'Per Department'},{value:'user',label:'Per User'}]} />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end', marginTop:'8px' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>{showToast('Limits saved (connect backend to save)');setModal(null)}}>Save Limits</Btn>
        </div>
      </Modal>

      <Modal open={modal==='delDept'} onClose={()=>setModal(null)} title="Delete Department">
        <Input label="Department ID" id="delid" value={form.delid||''} onChange={f('delid')} placeholder="Department ID" icon="hash" />
        <div style={{ background:'var(--red-dim)', border:'0.5px solid var(--red)', borderRadius:'var(--r-sm)', padding:'10px 12px', marginBottom:'12px', fontSize:'12px', color:'#ff8a7a' }}>
          <i className="ti ti-alert-triangle" style={{ marginRight:'6px' }} />This will delete the department and all its users.
        </div>
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn variant='danger' onClick={()=>{showToast('Department deleted','error');setModal(null)}}>Delete</Btn>
        </div>
      </Modal>

      <Modal open={modal==='delUser'} onClose={()=>setModal(null)} title="Delete User">
        <Input label="Username" id="deluname" value={form.deluname||''} onChange={f('deluname')} placeholder="Username to delete" icon="user" />
        <div style={{ display:'flex', gap:'8px', justifyContent:'flex-end', marginTop:'8px' }}>
          <Btn variant='outline' onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn variant='danger' onClick={()=>{showToast('User deleted','error');setModal(null)}}>Delete User</Btn>
        </div>
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)} />}
    </div>
  )
}
