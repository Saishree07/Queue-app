const BASE = import.meta.env.VITE_API_BASE || ''

function getToken() {
  return localStorage.getItem('sc_token')
}

async function request(method, path, body) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok && res.status !== 200) {
    const err = await res.json().catch(() => ({ message: `HTTP ${res.status}` }))
    throw new Error(err.message || `Request failed: ${res.status}`)
  }
  return res.json()
}

export const api = {
  get:    (path)        => request('GET',    path),
  post:   (path, body)  => request('POST',   path, body),
  delete: (path)        => request('DELETE', path),
  put:    (path, body)  => request('PUT',    path, body),
}

export function formatBytes(bytes) {
  if (!bytes) return '0 B'
  if (bytes >= 1_073_741_824) return (bytes / 1_073_741_824).toFixed(1) + ' GB'
  if (bytes >= 1_048_576)     return (bytes / 1_048_576).toFixed(1) + ' MB'
  if (bytes >= 1024)          return (bytes / 1024).toFixed(1) + ' KB'
  return bytes + ' B'
}

export function formatDate(str) {
  if (!str) return '—'
  return new Date(str).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

// Mock data for demo when backend is not connected
export const MOCK = {
  user: { username: 'VPP_1', department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_1', isAdmin: false },
  admin: { username: 'admin', department: 'Admin', folderPath: 'G:\\Overall Image Updated', isAdmin: true },
  departments: [
    { id:1, name:'Vehicle Production Plant', user_count:6, total_files:450, total_size_bytes:38*1024*1024*1024 },
    { id:2, name:'Powertrain Plant',         user_count:4, total_files:306, total_size_bytes:24*1024*1024*1024 },
    { id:3, name:'Production Control',       user_count:5, total_files:383, total_size_bytes:29*1024*1024*1024 },
    { id:4, name:'ASCM',                     user_count:2, total_files:132, total_size_bytes:9*1024*1024*1024 },
    { id:5, name:'Quality Assurance',        user_count:6, total_files:545, total_size_bytes:51*1024*1024*1024 },
    { id:6, name:'VPE',                      user_count:5, total_files:235, total_size_bytes:18*1024*1024*1024 },
    { id:7, name:'PTPE',                     user_count:2, total_files:98,  total_size_bytes:7*1024*1024*1024 },
    { id:8, name:'PLE',                      user_count:2, total_files:77,  total_size_bytes:5*1024*1024*1024 },
    { id:9, name:'ISIT',                     user_count:1, total_files:44,  total_size_bytes:3*1024*1024*1024 },
    { id:10,name:'GA',                       user_count:1, total_files:29,  total_size_bytes:2*1024*1024*1024 },
    { id:11,name:'OHS',                      user_count:1, total_files:63,  total_size_bytes:4*1024*1024*1024 },
    { id:12,name:'Security',                 user_count:1, total_files:101, total_size_bytes:8*1024*1024*1024 },
  ],
  files: Array.from({length:15}, (_,i) => ({
    id: i+1,
    filename: i%3===0 ? `VIDEO_20250725_${100000+i}.mp4` : `JPEG_20250725_${100000+i}.jpg`,
    mime_type: i%3===0 ? 'video/mp4' : 'image/jpeg',
    size_bytes: i%3===0 ? (100+i)*1024*1024 : (2+i)*1024*1024,
    department: ['Vehicle Production Plant','Quality Assurance','Production Control','VPE','Powertrain Plant'][i%5],
    username: ['VPP_1','QA_3','PC_2','VPE_1','PWT_2'][i%5],
    uploaded_at: new Date(Date.now() - i*3600000).toISOString(),
    server_path: 'G:\\Overall Image Updated\\dept\\user',
  })),
  users: [
    {id:1,username:'VPP_1',department:'Vehicle Production Plant',folder_path:'G:\\...\\VPP_1',is_admin:0,created_at:'2025-07-23'},
    {id:2,username:'VPP_2',department:'Vehicle Production Plant',folder_path:'G:\\...\\VPP_2',is_admin:0,created_at:'2025-07-23'},
    {id:3,username:'QA_1', department:'Quality Assurance',       folder_path:'G:\\...\\QA_1', is_admin:0,created_at:'2025-07-23'},
    {id:4,username:'QA_3', department:'Quality Assurance',       folder_path:'G:\\...\\QA_3', is_admin:0,created_at:'2025-07-23'},
    {id:5,username:'PC_2', department:'Production Control',      folder_path:'G:\\...\\PC_2', is_admin:0,created_at:'2025-07-23'},
    {id:6,username:'ISIT_1',department:'ISIT',                   folder_path:'G:\\...\\ISIT_1',is_admin:0,created_at:'2025-07-23'},
    {id:7,username:'admin',department:'Admin',                   folder_path:'G:\\...',        is_admin:1,created_at:'2025-07-23'},
  ],
}
