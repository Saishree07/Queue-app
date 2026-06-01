import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AdminLayout() {
  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'var(--ink)' }}>
      <Sidebar />
      <main style={{ flex:1, overflowY:'auto', overflowX:'hidden' }}>
        <Outlet />
      </main>
    </div>
  )
}
