import { useState, useMemo } from 'react'
import { Card, Btn, Modal, Badge, Empty, Toast } from '../components/UI'
import { formatBytes, formatDate, MOCK } from '../utils/api'

const COLORS = ['#f5a623','#1dbe85','#4a9cf5','#e8511a','#a78bfa']

function MediaThumb({ file, onClick }) {
  const isVideo = file.mime_type === 'video/mp4'
  const colors  = { 'Vehicle Production Plant':'#f5a623','Quality Assurance':'#1dbe85',
    'Production Control':'#4a9cf5','VPE':'#a78bfa','Powertrain Plant':'#e8511a' }
  const bg = colors[file.department] || '#6b7280'

  return (
    <div onClick={onClick} style={{ background:'var(--ink-2)', border:'0.5px solid var(--edge)',
      borderRadius:'var(--r-lg)', overflow:'hidden', cursor:'pointer', transition:'all 0.15s' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='var(--amber)'; e.currentTarget.style.transform='translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='var(--edge)'; e.currentTarget.style.transform='none' }}>
      <div style={{ height:'90px', background:`linear-gradient(135deg, ${bg}22, ${bg}44)`,
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
        <i className={`ti ti-${isVideo ? 'player-play' : 'photo'}`} style={{ fontSize:'28px', color:bg, opacity:0.8 }} />
        <span style={{ position:'absolute', top:'6px', left:'6px', background:'rgba(0,0,0,0.5)',
          color:bg, fontSize:'9px', fontWeight:700, padding:'2px 6px', borderRadius:'4px',
          fontFamily:'var(--font-mono)', textTransform:'uppercase' }}>
          {file.department.split(' ').map(w=>w[0]).join('').slice(0,4)}
        </span>
        {isVideo && <span style={{ position:'absolute', top:'6px', right:'6px', background:'rgba(0,0,0,0.5)',
          color:'var(--amber)', fontSize:'9px', padding:'2px 5px', borderRadius:'4px', fontFamily:'var(--font-mono)' }}>MP4</span>}
      </div>
      <div style={{ padding:'8px 10px' }}>
        <p style={{ fontSize:'11px', fontWeight:500, color:'var(--white)', overflow:'hidden',
          textOverflow:'ellipsis', whiteSpace:'nowrap', marginBottom:'2px' }}>
          {file.filename}
        </p>
        <p style={{ fontSize:'10px', color:'var(--muted)', fontFamily:'var(--font-mono)' }}>
          {file.username} · {formatBytes(file.size_bytes)}
        </p>
        <div style={{ display:'flex', gap:'4px', marginTop:'6px' }}>
          <button style={{ flex:1, padding:'4px', background:'var(--green-dim)', border:'none',
            borderRadius:'4px', color:'var(--green)', fontSize:'10px', cursor:'pointer',
            fontFamily:'var(--font-body)', fontWeight:500 }} onClick={e=>{e.stopPropagation()}}>
            <i className="ti ti-download" style={{ fontSize:'11px', marginRight:'3px' }} />DL
          </button>
          <button style={{ flex:1, padding:'4px', background:'var(--red-dim)', border:'none',
            borderRadius:'4px', color:'var(--red)', fontSize:'10px', cursor:'pointer',
            fontFamily:'var(--font-body)', fontWeight:500 }} onClick={e=>{e.stopPropagation()}}>
            <i className="ti ti-trash" style={{ fontSize:'11px', marginRight:'3px' }} />Del
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminMedia() {
  const [search,     setSearch]     = useState('')
  const [deptFilter, setDeptFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [fromDate,   setFromDate]   = useState('')
  const [toDate,     setToDate]     = useState('')
  const [preview,    setPreview]    = useState(null)
  const [toast,      setToast]      = useState(null)

  const files = useMemo(() => MOCK.files.filter(f => {
    if (search     && !f.filename.toLowerCase().includes(search.toLowerCase()) &&
                      !f.username.toLowerCase().includes(search.toLowerCase())) return false
    if (deptFilter && f.department !== deptFilter) return false
    if (typeFilter === 'image' && f.mime_type !== 'image/jpeg') return false
    if (typeFilter === 'video' && f.mime_type !== 'video/mp4')  return false
    return true
  }), [search, deptFilter, typeFilter])

  const depts = [...new Set(MOCK.files.map(f => f.department))]

  return (
    <div className="animate-fadeIn" style={{ padding:'28px', flex:1 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:700, marginBottom:'4px' }}>All Media</h1>
          <p style={{ color:'var(--muted)', fontSize:'13px' }}>{files.length} files found</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'20px',
        background:'var(--ink-2)', padding:'14px', borderRadius:'var(--r-lg)', border:'0.5px solid var(--edge)' }}>
        <div style={{ flex:1, minWidth:'180px', position:'relative' }}>
          <i className="ti ti-search" style={{ position:'absolute', left:'10px', top:'50%',
            transform:'translateY(-50%)', color:'var(--muted)', fontSize:'15px' }} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search filename, user..."
            style={{ width:'100%', padding:'8px 10px 8px 32px', background:'var(--ink-3)',
              border:'0.5px solid var(--edge-2)', borderRadius:'var(--r-sm)', color:'var(--white)',
              fontSize:'13px', fontFamily:'var(--font-body)', outline:'none' }} />
        </div>
        <select value={deptFilter} onChange={e=>setDeptFilter(e.target.value)}
          style={{ padding:'8px 10px', background:'var(--ink-3)', border:'0.5px solid var(--edge-2)',
            borderRadius:'var(--r-sm)', color:'var(--white)', fontSize:'12px', fontFamily:'var(--font-body)', outline:'none' }}>
          <option value="">All Departments</option>
          {depts.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}
          style={{ padding:'8px 10px', background:'var(--ink-3)', border:'0.5px solid var(--edge-2)',
            borderRadius:'var(--r-sm)', color:'var(--white)', fontSize:'12px', fontFamily:'var(--font-body)', outline:'none' }}>
          <option value="">All Types</option>
          <option value="image">Images Only</option>
          <option value="video">Videos Only</option>
        </select>
        <input type="date" value={fromDate} onChange={e=>setFromDate(e.target.value)}
          style={{ padding:'8px 10px', background:'var(--ink-3)', border:'0.5px solid var(--edge-2)',
            borderRadius:'var(--r-sm)', color:'var(--white)', fontSize:'12px', fontFamily:'var(--font-body)', outline:'none' }} />
        <input type="date" value={toDate} onChange={e=>setToDate(e.target.value)}
          style={{ padding:'8px 10px', background:'var(--ink-3)', border:'0.5px solid var(--edge-2)',
            borderRadius:'var(--r-sm)', color:'var(--white)', fontSize:'12px', fontFamily:'var(--font-body)', outline:'none' }} />
        {(search||deptFilter||typeFilter) && (
          <Btn variant='ghost' size='sm' onClick={()=>{setSearch('');setDeptFilter('');setTypeFilter('')}}>
            <i className="ti ti-x" /> Clear
          </Btn>
        )}
      </div>

      {/* Grid */}
      {files.length === 0 ? (
        <Empty icon='photo-off' title='No files found' desc='Try adjusting your filters.' />
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:'10px' }}>
          {files.map(f => (
            <MediaThumb key={f.id} file={f} onClick={() => setPreview(f)} />
          ))}
        </div>
      )}

      {/* Preview Modal */}
      <Modal open={!!preview} onClose={()=>setPreview(null)} title={preview?.filename || ''} width='560px'>
        {preview && (<>
          <div style={{ background:'var(--ink-3)', borderRadius:'var(--r-md)', height:'200px',
            display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
            <i className={`ti ti-${preview.mime_type==='video/mp4'?'player-play':'photo'}`}
              style={{ fontSize:'64px', color:'var(--ink-5)' }} />
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'16px' }}>
            {[
              ['User',       preview.username],
              ['Department', preview.department],
              ['Size',       formatBytes(preview.size_bytes)],
              ['Uploaded',   formatDate(preview.uploaded_at)],
              ['Type',       preview.mime_type],
              ['Server Path',preview.server_path],
            ].map(([k,v]) => (
              <div key={k} style={{ background:'var(--ink-3)', borderRadius:'var(--r-sm)', padding:'8px 10px' }}>
                <div style={{ fontSize:'10px', color:'var(--muted)', marginBottom:'2px', textTransform:'uppercase', letterSpacing:'0.05em', fontFamily:'var(--font-head)' }}>{k}</div>
                <div style={{ fontSize:'12px', fontFamily:'var(--font-mono)', color:'var(--white)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', gap:'8px' }}>
            <Btn variant='success' style={{ flex:1, justifyContent:'center' }}>
              <i className="ti ti-download" /> Download
            </Btn>
            <Btn variant='danger' onClick={()=>{setPreview(null);setToast({msg:'File deleted',type:'error'})}}>
              <i className="ti ti-trash" /> Delete
            </Btn>
            <Btn variant='outline' onClick={()=>setPreview(null)}>
              <i className="ti ti-x" /> Close
            </Btn>
          </div>
        </>)}
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={()=>setToast(null)} />}
    </div>
  )
}
