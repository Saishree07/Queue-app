import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Modal, Toast } from '../components/UI'
import { formatBytes, formatDate, MOCK } from '../utils/api'

// ── Upload Progress Bar ───────────────────────────────────────────────────
function UploadProgress({ filename, percent, onCancel }) {
  return (
    <div style={{ background:'#1a1c24', border:'0.5px solid rgba(245,166,35,0.3)',
      borderRadius:'10px', padding:'14px 16px', marginBottom:'10px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
        <span style={{ fontSize:'12px', color:'#f4f3ef', fontFamily:'monospace' }}>{filename}</span>
        <span style={{ fontSize:'12px', color:'#f5a623', fontFamily:'monospace' }}>{percent}%</span>
      </div>
      <div style={{ height:'6px', background:'rgba(255,255,255,0.08)', borderRadius:'99px', overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${percent}%`, background:'#f5a623',
          borderRadius:'99px', transition:'width 0.3s' }} />
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'8px', alignItems:'center' }}>
        <span style={{ fontSize:'11px', color:'#6b7280' }}>Uploading... do not close</span>
        <button onClick={onCancel} style={{ background:'#e8511a22', border:'0.5px solid #e8511a55',
          borderRadius:'5px', padding:'3px 10px', color:'#e8511a', fontSize:'11px', cursor:'pointer',
          fontFamily:'inherit' }}>Cancel</button>
      </div>
    </div>
  )
}

// ── Pending Queue Item ────────────────────────────────────────────────────
function PendingItem({ item, onResume, onDelete }) {
  return (
    <div style={{ background:'#1a1c24', border:'0.5px solid rgba(255,255,255,0.07)',
      borderRadius:'8px', padding:'12px 14px', marginBottom:'8px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'4px' }}>
        <span style={{ fontSize:'11px', color:'#f4f3ef', fontFamily:'monospace',
          overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', flex:1, marginRight:'8px' }}>
          {item.filename}
        </span>
        <span style={{ fontSize:'10px', color:'#6b7280', flexShrink:0, fontFamily:'monospace' }}>
          {item.size}
        </span>
      </div>
      <div style={{ display:'flex', gap:'6px', marginTop:'8px' }}>
        <button onClick={onResume} style={{ flex:1, padding:'5px', background:'#1dbe8522',
          border:'0.5px solid #1dbe8555', borderRadius:'5px', color:'#1dbe85',
          fontSize:'11px', cursor:'pointer', fontFamily:'inherit', fontWeight:500 }}>
          Resume
        </button>
        <button onClick={onDelete} style={{ flex:1, padding:'5px', background:'#e8511a22',
          border:'0.5px solid #e8511a55', borderRadius:'5px', color:'#e8511a',
          fontSize:'11px', cursor:'pointer', fontFamily:'inherit', fontWeight:500 }}>
          Delete
        </button>
      </div>
    </div>
  )
}

// ── File Card ─────────────────────────────────────────────────────────────
function FileCard({ file, onPreview, onDelete, onDownload }) {
  const isVideo = file.mime_type === 'video/mp4'
  const [hov, setHov] = useState(false)
  return (
    <div onClick={() => onPreview(file)}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background:'#161820', border:`0.5px solid ${hov ? '#f5a623' : 'rgba(255,255,255,0.07)'}`,
        borderRadius:'10px', overflow:'hidden', cursor:'pointer',
        transform: hov ? 'translateY(-2px)' : 'none', transition:'all 0.15s' }}>
      <div style={{ height:'88px', background: isVideo
          ? 'linear-gradient(135deg,#0f1929,#1a1040)'
          : 'linear-gradient(135deg,#0f291a,#102040)',
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
        <i className={`ti ti-${isVideo ? 'player-play' : 'photo'}`}
          style={{ fontSize:'28px', color: isVideo ? '#4a9cf5' : '#1dbe85', opacity:0.7 }} />
        {isVideo && (
          <span style={{ position:'absolute', top:'5px', right:'5px', background:'rgba(74,156,245,0.2)',
            color:'#4a9cf5', fontSize:'8px', padding:'2px 5px', borderRadius:'4px', fontFamily:'monospace' }}>MP4</span>
        )}
      </div>
      <div style={{ padding:'8px 10px' }}>
        <p style={{ fontSize:'11px', fontWeight:500, overflow:'hidden', textOverflow:'ellipsis',
          whiteSpace:'nowrap', marginBottom:'2px', color:'#f4f3ef' }}>{file.filename}</p>
        <p style={{ fontSize:'10px', color:'#6b7280', fontFamily:'monospace', marginBottom:'6px' }}>
          {formatBytes(file.size_bytes)} · {formatDate(file.uploaded_at)}
        </p>
        <div style={{ display:'flex', gap:'4px' }}>
          <button onClick={e => { e.stopPropagation(); onDownload(file) }}
            style={{ flex:1, padding:'4px', background:'rgba(29,190,133,0.1)', border:'none',
              borderRadius:'4px', color:'#1dbe85', fontSize:'10px', cursor:'pointer', fontFamily:'inherit' }}>
            <i className="ti ti-download" style={{ fontSize:'11px', marginRight:'3px' }} />Download
          </button>
          <button onClick={e => { e.stopPropagation(); onDelete(file) }}
            style={{ padding:'4px 8px', background:'rgba(232,81,26,0.1)', border:'none',
              borderRadius:'4px', color:'#e8511a', fontSize:'10px', cursor:'pointer' }}>
            <i className="ti ti-trash" style={{ fontSize:'11px' }} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────
export default function UserDashboard() {
  const { user, logout }          = useAuth()
  const navigate                  = useNavigate()
  const [search,   setSearch]     = useState('')
  const [fromDate, setFromDate]   = useState('')
  const [toDate,   setToDate]     = useState('')
  const [preview,  setPreview]    = useState(null)
  const [toast,    setToast]      = useState(null)
  const [tab,      setTab]        = useState('files') // 'files' | 'upload' | 'queue'
  const [isOnline, setIsOnline]   = useState(navigator.onLine)

  // Simulated upload state
  const [uploading,  setUploading]  = useState(false)
  const [uploadPct,  setUploadPct]  = useState(0)
  const [uploadFile, setUploadFile] = useState('')

  // Pending queue (simulated)
  const [queue, setQueue] = useState([
    { id:1, filename:'JPEG_20250722_231029_24844640.jpg', size:'20 MB' },
    { id:2, filename:'VIDEO_20250722_064119_825494848.mp4', size:'200 MB' },
  ])

  // Network monitor
  useEffect(() => {
    const online  = () => { setIsOnline(true);  showToast('Network restored — resuming uploads', 'success') }
    const offline = () => { setIsOnline(false); showToast('No network — files will queue automatically', 'error') }
    window.addEventListener('online',  online)
    window.addEventListener('offline', offline)
    return () => { window.removeEventListener('online', online); window.removeEventListener('offline', offline) }
  }, [])

  const showToast = (msg, type='success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const myFiles = useMemo(() => MOCK.files.filter(f => {
    if (f.username !== (user?.username || 'VPP_1')) return false
    if (search && !f.filename.toLowerCase().includes(search.toLowerCase())) return false
    if (fromDate && f.uploaded_at < fromDate) return false
    if (toDate   && f.uploaded_at > toDate + 'T23:59:59') return false
    return true
  }), [search, fromDate, toDate, user])

  const totalImages = myFiles.filter(f => f.mime_type !== 'video/mp4').length
  const totalVideos = myFiles.filter(f => f.mime_type === 'video/mp4').length
  const totalSize   = myFiles.reduce((s, f) => s + f.size_bytes, 0)

  // Simulate upload
  const simulateUpload = () => {
    if (!isOnline) {
      const newItem = { id: Date.now(), filename: `JPEG_${Date.now()}.jpg`, size: '4.2 MB' }
      setQueue(q => [...q, newItem])
      showToast('No network — file queued. Will upload when connection restores.', 'error')
      setTab('queue')
      return
    }
    const fname = `JPEG_${new Date().toISOString().replace(/[-:.TZ]/g,'').slice(0,15)}.jpg`
    setUploadFile(fname)
    setUploading(true)
    setUploadPct(0)
    setTab('upload')
    let pct = 0
    const iv = setInterval(() => {
      pct += Math.floor(Math.random() * 12) + 4
      if (pct >= 100) {
        pct = 100
        clearInterval(iv)
        setUploadPct(100)
        setTimeout(() => {
          setUploading(false)
          setTab('files')
          showToast(`${fname} uploaded successfully!`, 'success')
        }, 600)
      } else {
        setUploadPct(pct)
      }
    }, 300)
  }

  const handleDelete = (file) => {
    showToast(`${file.filename} deleted`, 'error')
    setPreview(null)
  }

  const handleDownload = (file) => {
    showToast(`Downloading ${file.filename}...`, 'success')
  }

  const resumeQueueItem = (item) => {
    setQueue(q => q.filter(x => x.id !== item.id))
    showToast(`${item.filename} resumed and uploaded`, 'success')
  }

  const deleteQueueItem = (item) => {
    setQueue(q => q.filter(x => x.id !== item.id))
    showToast(`${item.filename} removed from queue`, 'error')
  }

  // ─ UI ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight:'100vh', background:'#0d0e12', display:'flex', flexDirection:'column',
      fontFamily:"'Outfit', system-ui, sans-serif", color:'#f4f3ef' }}>

      {/* Top bar */}
      <header style={{ background:'#161820', borderBottom:'0.5px solid rgba(255,255,255,0.07)',
        padding:'0 20px', height:'54px', display:'flex', alignItems:'center', gap:'12px',
        position:'sticky', top:0, zIndex:50, flexShrink:0 }}>
        <div style={{ width:'30px', height:'30px', background:'#f5a623', borderRadius:'7px',
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <i className="ti ti-shield-lock" style={{ color:'#0d0e12', fontSize:'16px' }} />
        </div>
        <span style={{ fontWeight:700, fontSize:'14px', letterSpacing:'0.02em' }}>SecureCam</span>
        <div style={{ width:'1px', height:'18px', background:'rgba(255,255,255,0.1)' }} />
        <span style={{ fontSize:'13px', fontWeight:600, color:'#f5a623', fontFamily:'monospace' }}>
          {user?.username || 'VPP_1'}
        </span>
        <span style={{ fontSize:'10px', background:'rgba(245,166,35,0.12)', color:'#f5a623',
          padding:'2px 9px', borderRadius:'20px', fontWeight:600 }}>
          {user?.department || 'Vehicle Production Plant'}
        </span>

        {/* Network status */}
        <div style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'11px',
          color: isOnline ? '#1dbe85' : '#e8511a', fontFamily:'monospace' }}>
          <div style={{ width:'7px', height:'7px', borderRadius:'50%',
            background: isOnline ? '#1dbe85' : '#e8511a',
            animation: isOnline ? 'none' : 'pulse 1.5s infinite' }} />
          {isOnline ? 'Online' : 'Offline'}
        </div>

        {/* Pending badge */}
        {queue.length > 0 && (
          <button onClick={() => setTab('queue')}
            style={{ display:'flex', alignItems:'center', gap:'5px', background:'rgba(245,166,35,0.12)',
              border:'0.5px solid rgba(245,166,35,0.3)', borderRadius:'20px', padding:'3px 10px',
              color:'#f5a623', fontSize:'11px', cursor:'pointer', fontFamily:'inherit' }}>
            <i className="ti ti-clock" style={{ fontSize:'13px' }} />
            {queue.length} file{queue.length > 1 ? 's' : ''} pending upload
          </button>
        )}

        <div style={{ marginLeft:'auto', display:'flex', gap:'8px', alignItems:'center' }}>
          <span style={{ fontSize:'10px', color:'#4b5563', fontFamily:'monospace' }}>
            {user?.folderPath || 'G:\\...\\VPP_1'}
          </span>
          <button onClick={() => { logout(); navigate('/login') }}
            style={{ padding:'5px 12px', background:'transparent', border:'0.5px solid rgba(255,255,255,0.12)',
              borderRadius:'6px', color:'#9ca3af', fontSize:'12px', cursor:'pointer', fontFamily:'inherit',
              display:'flex', alignItems:'center', gap:'5px' }}>
            <i className="ti ti-logout" /> Logout
          </button>
        </div>
      </header>

      <main style={{ flex:1, padding:'24px', maxWidth:'1200px', margin:'0 auto', width:'100%' }}>

        {/* Stats row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'10px', marginBottom:'20px' }}>
          {[
            { icon:'photo',    label:'My Images',  value: totalImages, color:'#f5a623' },
            { icon:'video',    label:'My Videos',  value: totalVideos, color:'#4a9cf5' },
            { icon:'database', label:'Total Size',  value: formatBytes(totalSize), color:'#1dbe85' },
            { icon:'clock',    label:'Pending',     value: queue.length, color: queue.length > 0 ? '#e8511a' : '#6b7280' },
          ].map(s => (
            <div key={s.label} style={{ background:'#161820', border:'0.5px solid rgba(255,255,255,0.07)',
              borderRadius:'10px', padding:'14px 16px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                <i className={`ti ti-${s.icon}`} style={{ fontSize:'16px', color: s.color }} />
                <span style={{ fontSize:'10px', color:'#6b7280', textTransform:'uppercase', letterSpacing:'0.06em' }}>
                  {s.label}
                </span>
              </div>
              <div style={{ fontSize:'22px', fontWeight:700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div style={{ display:'flex', gap:'4px', marginBottom:'16px',
          background:'#161820', padding:'5px', borderRadius:'10px',
          border:'0.5px solid rgba(255,255,255,0.07)', width:'fit-content' }}>
          {[
            { id:'files',  icon:'photo',      label:'My Files' },
            { id:'upload', icon:'upload',     label:'Upload Status' },
            { id:'queue',  icon:'clock',      label:`Queue (${queue.length})` },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ padding:'7px 14px', borderRadius:'7px', border:'none', cursor:'pointer',
                fontFamily:'inherit', fontSize:'12px', fontWeight:500,
                display:'flex', alignItems:'center', gap:'6px',
                background: tab === t.id ? '#f5a623' : 'transparent',
                color: tab === t.id ? '#0d0e12' : '#9ca3af', transition:'all 0.15s' }}>
              <i className={`ti ti-${t.icon}`} style={{ fontSize:'14px' }} />
              {t.label}
            </button>
          ))}
          <button onClick={simulateUpload}
            style={{ padding:'7px 14px', borderRadius:'7px', border:'none', cursor:'pointer',
              fontFamily:'inherit', fontSize:'12px', fontWeight:500,
              display:'flex', alignItems:'center', gap:'6px',
              background:'rgba(29,190,133,0.15)', color:'#1dbe85', marginLeft:'4px' }}>
            <i className="ti ti-camera" style={{ fontSize:'14px' }} />
            Simulate Upload
          </button>
        </div>

        {/* ── FILES TAB ── */}
        {tab === 'files' && (
          <div>
            {/* Search & filter */}
            <div style={{ display:'flex', gap:'8px', marginBottom:'16px', flexWrap:'wrap',
              background:'#161820', padding:'12px', borderRadius:'10px',
              border:'0.5px solid rgba(255,255,255,0.07)' }}>
              <div style={{ flex:1, minWidth:'160px', position:'relative' }}>
                <i className="ti ti-search" style={{ position:'absolute', left:'10px', top:'50%',
                  transform:'translateY(-50%)', color:'#6b7280', fontSize:'14px' }} />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search my files..."
                  style={{ width:'100%', padding:'8px 10px 8px 30px', background:'#1e2028',
                    border:'0.5px solid rgba(255,255,255,0.1)', borderRadius:'7px',
                    color:'#f4f3ef', fontSize:'13px', fontFamily:'inherit', outline:'none' }} />
              </div>
              <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
                style={{ padding:'8px 10px', background:'#1e2028', border:'0.5px solid rgba(255,255,255,0.1)',
                  borderRadius:'7px', color:'#f4f3ef', fontSize:'12px', fontFamily:'inherit', outline:'none' }} />
              <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
                style={{ padding:'8px 10px', background:'#1e2028', border:'0.5px solid rgba(255,255,255,0.1)',
                  borderRadius:'7px', color:'#f4f3ef', fontSize:'12px', fontFamily:'inherit', outline:'none' }} />
              {(search || fromDate || toDate) && (
                <button onClick={() => { setSearch(''); setFromDate(''); setToDate('') }}
                  style={{ padding:'8px 12px', background:'rgba(255,255,255,0.06)', border:'none',
                    borderRadius:'7px', color:'#9ca3af', fontSize:'12px', cursor:'pointer', fontFamily:'inherit' }}>
                  Clear
                </button>
              )}
            </div>

            <p style={{ fontSize:'11px', color:'#4b5563', marginBottom:'12px' }}>
              {myFiles.length} file{myFiles.length !== 1 ? 's' : ''} — showing your uploads only
            </p>

            {myFiles.length === 0 ? (
              <div style={{ textAlign:'center', padding:'4rem', color:'#4b5563' }}>
                <i className="ti ti-photo-off" style={{ fontSize:'48px', display:'block', marginBottom:'12px' }} />
                <p style={{ fontWeight:600, marginBottom:'4px' }}>No files yet</p>
                <p style={{ fontSize:'13px' }}>Use the mobile app to capture and upload media.</p>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(165px,1fr))', gap:'10px' }}>
                {myFiles.map(f => (
                  <FileCard key={f.id} file={f}
                    onPreview={setPreview}
                    onDelete={handleDelete}
                    onDownload={handleDownload} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── UPLOAD STATUS TAB ── */}
        {tab === 'upload' && (
          <div style={{ maxWidth:'600px' }}>
            <h2 style={{ fontSize:'15px', fontWeight:600, marginBottom:'16px' }}>Upload Status</h2>

            {uploading ? (
              <UploadProgress
                filename={uploadFile}
                percent={uploadPct}
                onCancel={() => { setUploading(false); showToast('Upload cancelled', 'error') }} />
            ) : (
              <div style={{ background:'#161820', border:'0.5px solid rgba(29,190,133,0.3)',
                borderRadius:'10px', padding:'16px', display:'flex', alignItems:'center', gap:'12px' }}>
                <i className="ti ti-circle-check" style={{ fontSize:'24px', color:'#1dbe85' }} />
                <div>
                  <p style={{ fontSize:'13px', fontWeight:600, color:'#1dbe85' }}>All uploads complete</p>
                  <p style={{ fontSize:'11px', color:'#6b7280' }}>No active uploads at this time</p>
                </div>
              </div>
            )}

            {/* Upload confirmation message */}
            {!uploading && (
              <div style={{ marginTop:'16px', background:'#161820',
                border:'0.5px solid rgba(255,255,255,0.07)', borderRadius:'10px', padding:'16px' }}>
                <p style={{ fontSize:'12px', color:'#9ca3af', marginBottom:'10px', fontWeight:600,
                  textTransform:'uppercase', letterSpacing:'0.05em' }}>Recent Uploads</p>
                {[
                  { name:'JPEG_20250725_802532.jpg', size:'4.2 MB', status:'Uploaded successfully' },
                  { name:'VIDEO_20250725_064119.mp4', size:'120 MB', status:'Uploaded successfully' },
                ].map(u => (
                  <div key={u.name} style={{ display:'flex', justifyContent:'space-between',
                    padding:'8px 0', borderBottom:'0.5px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ fontSize:'12px', fontFamily:'monospace', color:'#f4f3ef' }}>{u.name}</span>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:'10px', color:'#1dbe85' }}>{u.status}</div>
                      <div style={{ fontSize:'10px', color:'#6b7280', fontFamily:'monospace' }}>{u.size}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── QUEUE TAB ── */}
        {tab === 'queue' && (
          <div style={{ maxWidth:'600px' }}>
            {/* Network warning banner */}
            {!isOnline && (
              <div style={{ background:'rgba(232,81,26,0.1)', border:'0.5px solid rgba(232,81,26,0.4)',
                borderRadius:'10px', padding:'14px 16px', marginBottom:'16px',
                display:'flex', alignItems:'flex-start', gap:'10px' }}>
                <i className="ti ti-wifi-off" style={{ fontSize:'20px', color:'#e8511a', flexShrink:0 }} />
                <div>
                  <p style={{ fontSize:'13px', fontWeight:600, color:'#e8511a', marginBottom:'2px' }}>
                    No network connection
                  </p>
                  <p style={{ fontSize:'12px', color:'#9ca3af' }}>
                    The upload is delayed due to network and will resume automatically when connection is restored.
                  </p>
                </div>
              </div>
            )}

            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px' }}>
              <h2 style={{ fontSize:'15px', fontWeight:600 }}>
                Pending Queue
                {queue.length > 0 && (
                  <span style={{ marginLeft:'8px', background:'rgba(232,81,26,0.15)',
                    color:'#e8511a', fontSize:'11px', padding:'2px 8px', borderRadius:'20px',
                    fontWeight:600 }}>{queue.length} file{queue.length > 1 ? 's' : ''}</span>
                )}
              </h2>
              {queue.length > 0 && isOnline && (
                <button onClick={() => { setQueue([]); showToast('All files uploaded successfully!') }}
                  style={{ padding:'6px 12px', background:'rgba(29,190,133,0.15)',
                    border:'0.5px solid rgba(29,190,133,0.3)', borderRadius:'6px',
                    color:'#1dbe85', fontSize:'12px', cursor:'pointer', fontFamily:'inherit', fontWeight:500 }}>
                  Resume All
                </button>
              )}
            </div>

            {queue.length === 0 ? (
              <div style={{ background:'#161820', border:'0.5px solid rgba(255,255,255,0.07)',
                borderRadius:'10px', padding:'2rem', textAlign:'center' }}>
                <i className="ti ti-circle-check" style={{ fontSize:'36px', color:'#1dbe85', display:'block', marginBottom:'8px' }} />
                <p style={{ color:'#6b7280', fontSize:'13px' }}>No pending uploads</p>
              </div>
            ) : (
              queue.map(item => (
                <PendingItem key={item.id} item={item}
                  onResume={() => resumeQueueItem(item)}
                  onDelete={() => deleteQueueItem(item)} />
              ))
            )}
          </div>
        )}
      </main>

      {/* ── Preview Modal ── */}
      {preview && (
        <div onClick={e => e.target === e.currentTarget && setPreview(null)}
          style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:1000,
            display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem' }}>
          <div style={{ background:'#161820', border:'0.5px solid rgba(255,255,255,0.12)',
            borderRadius:'16px', padding:'24px', width:'100%', maxWidth:'520px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' }}>
              <h3 style={{ fontSize:'14px', fontWeight:600, fontFamily:'monospace',
                overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', flex:1, marginRight:'8px' }}>
                {preview.filename}
              </h3>
              <button onClick={() => setPreview(null)}
                style={{ background:'none', border:'none', color:'#6b7280', cursor:'pointer', fontSize:'18px', lineHeight:1 }}>
                <i className="ti ti-x" />
              </button>
            </div>

            {/* Preview area — image or video */}
            <div style={{ background:'#0d0e12', borderRadius:'10px', height:'200px',
              display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px',
              overflow:'hidden', position:'relative' }}>
              {preview.mime_type === 'video/mp4' ? (
                <div style={{ textAlign:'center' }}>
                  <div style={{ width:'52px', height:'52px', background:'rgba(74,156,245,0.15)',
                    borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 8px' }}>
                    <i className="ti ti-player-play" style={{ fontSize:'24px', color:'#4a9cf5', marginLeft:'3px' }} />
                  </div>
                  <p style={{ fontSize:'12px', color:'#6b7280' }}>Video preview — click Download to view</p>
                </div>
              ) : (
                <div style={{ textAlign:'center' }}>
                  <i className="ti ti-photo" style={{ fontSize:'52px', color:'rgba(255,255,255,0.1)', display:'block', marginBottom:'8px' }} />
                  <p style={{ fontSize:'12px', color:'#6b7280' }}>Image preview</p>
                </div>
              )}
            </div>

            {/* Metadata */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px', marginBottom:'16px' }}>
              {[
                ['Size',       formatBytes(preview.size_bytes)],
                ['Uploaded',   formatDate(preview.uploaded_at)],
                ['Type',       preview.mime_type],
                ['Server Path', preview.server_path],
              ].map(([k, v]) => (
                <div key={k} style={{ background:'#1e2028', borderRadius:'7px', padding:'8px 10px' }}>
                  <div style={{ fontSize:'9px', color:'#6b7280', textTransform:'uppercase',
                    letterSpacing:'0.06em', marginBottom:'2px' }}>{k}</div>
                  <div style={{ fontSize:'11px', fontFamily:'monospace', color:'#f4f3ef',
                    overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ display:'flex', gap:'8px' }}>
              <button onClick={() => { handleDownload(preview); setPreview(null) }}
                style={{ flex:1, padding:'9px', background:'#f5a623', border:'none', borderRadius:'7px',
                  color:'#0d0e12', fontSize:'13px', fontWeight:600, cursor:'pointer', fontFamily:'inherit',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}>
                <i className="ti ti-download" /> Download
              </button>
              <button onClick={() => handleDelete(preview)}
                style={{ flex:1, padding:'9px', background:'rgba(232,81,26,0.15)',
                  border:'0.5px solid rgba(232,81,26,0.3)', borderRadius:'7px',
                  color:'#e8511a', fontSize:'13px', fontWeight:600, cursor:'pointer', fontFamily:'inherit',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}>
                <i className="ti ti-trash" /> Delete
              </button>
              <button onClick={() => setPreview(null)}
                style={{ padding:'9px 14px', background:'rgba(255,255,255,0.05)',
                  border:'0.5px solid rgba(255,255,255,0.1)', borderRadius:'7px',
                  color:'#9ca3af', fontSize:'13px', cursor:'pointer', fontFamily:'inherit' }}>
                <i className="ti ti-x" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div style={{ position:'fixed', bottom:'20px', right:'20px', zIndex:2000,
          background:'#1e2028', border:`0.5px solid ${toast.type === 'success' ? '#1dbe85' : '#e8511a'}`,
          borderRadius:'10px', padding:'12px 16px', display:'flex', alignItems:'center',
          gap:'10px', maxWidth:'340px', boxShadow:'0 4px 20px rgba(0,0,0,0.4)' }}>
          <i className={`ti ti-${toast.type === 'success' ? 'circle-check' : 'alert-circle'}`}
            style={{ fontSize:'18px', color: toast.type === 'success' ? '#1dbe85' : '#e8511a', flexShrink:0 }} />
          <span style={{ fontSize:'13px', flex:1, color:'#f4f3ef' }}>{toast.msg}</span>
          <button onClick={() => setToast(null)}
            style={{ background:'none', border:'none', color:'#6b7280', cursor:'pointer', padding:'2px' }}>
            <i className="ti ti-x" style={{ fontSize:'16px' }} />
          </button>
        </div>
      )}

    </div>
  )
}
