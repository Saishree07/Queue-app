import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

// ── All valid credentials (no backend needed) ──────────────────────────────
const CREDENTIALS = {
  // Admin
  'admin': { password: 'Admin@1234', isAdmin: true,  department: 'Admin', folderPath: 'G:\\Overall Image Updated' },

  // Vehicle Production Plant
  'VPP_1': { password: 'VPP1@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_1' },
  'VPP_2': { password: 'VPP2@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_2' },
  'VPP_3': { password: 'VPP3@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_3' },
  'VPP_4': { password: 'VPP4@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_4' },
  'VPP_5': { password: 'VPP5@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_5' },
  'VPP_6': { password: 'VPP6@pass',  isAdmin: false, department: 'Vehicle Production Plant', folderPath: 'G:\\Overall Image Updated\\Vehicle Production Plant\\VPP_6' },

  // Powertrain Plant
  'PWT_1': { password: 'PWT1@pass',  isAdmin: false, department: 'Powertrain Plant', folderPath: 'G:\\Overall Image Updated\\Power Train Plant\\PWT_1' },
  'PWT_2': { password: 'PWT2@pass',  isAdmin: false, department: 'Powertrain Plant', folderPath: 'G:\\Overall Image Updated\\Power Train Plant\\PWT_2' },
  'PWT_3': { password: 'PWT3@pass',  isAdmin: false, department: 'Powertrain Plant', folderPath: 'G:\\Overall Image Updated\\Power Train Plant\\PWT_3' },
  'PWT_4': { password: 'PWT4@pass',  isAdmin: false, department: 'Powertrain Plant', folderPath: 'G:\\Overall Image Updated\\Power Train Plant\\PWT_4' },

  // Production Control
  'PC_1':  { password: 'PC1@pass',   isAdmin: false, department: 'Production Control', folderPath: 'G:\\Overall Image Updated\\Production control\\PC_1' },
  'PC_2':  { password: 'PC2@pass',   isAdmin: false, department: 'Production Control', folderPath: 'G:\\Overall Image Updated\\Production control\\PC_2' },
  'PC_3':  { password: 'PC3@pass',   isAdmin: false, department: 'Production Control', folderPath: 'G:\\Overall Image Updated\\Production control\\PC_3' },
  'PC_4':  { password: 'PC4@pass',   isAdmin: false, department: 'Production Control', folderPath: 'G:\\Overall Image Updated\\Production control\\PC_4' },
  'PC_5':  { password: 'PC5@pass',   isAdmin: false, department: 'Production Control', folderPath: 'G:\\Overall Image Updated\\Production control\\PC_5' },

  // ASCM
  'ASCM_1': { password: 'ASCM1@pass', isAdmin: false, department: 'ASCM', folderPath: 'G:\\Overall Image Updated\\ASCM\\ASCM_1' },
  'ASCM_2': { password: 'ASCM2@pass', isAdmin: false, department: 'ASCM', folderPath: 'G:\\Overall Image Updated\\ASCM\\ASCM_2' },

  // Quality Assurance
  'QA_1':  { password: 'QA1@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_1' },
  'QA_2':  { password: 'QA2@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_2' },
  'QA_3':  { password: 'QA3@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_3' },
  'QA_4':  { password: 'QA4@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_4' },
  'QA_5':  { password: 'QA5@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_5' },
  'QA_6':  { password: 'QA6@pass',   isAdmin: false, department: 'Quality Assurance', folderPath: 'G:\\Overall Image Updated\\Quality Assurance\\QA_6' },

  // VPE
  'VPE_1': { password: 'VPE1@pass',  isAdmin: false, department: 'VPE', folderPath: 'G:\\Overall Image Updated\\VPE\\VPE_1' },
  'VPE_2': { password: 'VPE2@pass',  isAdmin: false, department: 'VPE', folderPath: 'G:\\Overall Image Updated\\VPE\\VPE_2' },
  'VPE_3': { password: 'VPE3@pass',  isAdmin: false, department: 'VPE', folderPath: 'G:\\Overall Image Updated\\VPE\\VPE_3' },
  'VPE_4': { password: 'VPE4@pass',  isAdmin: false, department: 'VPE', folderPath: 'G:\\Overall Image Updated\\VPE\\VPE_4' },
  'VPE_5': { password: 'VPE5@pass',  isAdmin: false, department: 'VPE', folderPath: 'G:\\Overall Image Updated\\VPE\\VPE_5' },

  // PTPE
  'PTPE_1': { password: 'PTPE1@pass', isAdmin: false, department: 'PTPE', folderPath: 'G:\\Overall Image Updated\\PTPE\\PTPE_1' },
  'PTPE_2': { password: 'PTPE2@pass', isAdmin: false, department: 'PTPE', folderPath: 'G:\\Overall Image Updated\\PTPE\\PTPE_2' },

  // PLE
  'PLE_1':  { password: 'PLE1@pass',  isAdmin: false, department: 'PLE',  folderPath: 'G:\\Overall Image Updated\\PLE\\PLE_1' },
  'PLE_2':  { password: 'PLE2@pass',  isAdmin: false, department: 'PLE',  folderPath: 'G:\\Overall Image Updated\\PLE\\PLE_2' },

  // ISIT
  'ISIT_1': { password: 'ISIT1@pass', isAdmin: false, department: 'ISIT', folderPath: 'G:\\Overall Image Updated\\ISIT\\ISIT_1' },

  // GA
  'GA_1':   { password: 'GA1@pass',   isAdmin: false, department: 'GA',   folderPath: 'G:\\Overall Image Updated\\GA\\GA_1' },

  // OHS
  'OHS_1':  { password: 'OHS1@pass',  isAdmin: false, department: 'OHS',  folderPath: 'G:\\Overall Image Updated\\OHS\\OHS_1' },

  // Security
  'SECURITY_1': { password: 'SEC1@pass', isAdmin: false, department: 'Security', folderPath: 'G:\\Overall Image Updated\\Security\\SECURITY_1' },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sc_user')) } catch { return null }
  })

  const login = useCallback((username, password) => {
    const cred = CREDENTIALS[username]

    // Check username exists and password matches
    if (!cred || cred.password !== password) {
      throw new Error('Invalid Username or Password')
    }

    const userData = {
      username,
      department: cred.department,
      folderPath: cred.folderPath,
      isAdmin:    cred.isAdmin,
    }
    setUser(userData)
    localStorage.setItem('sc_user', JSON.stringify(userData))
    return userData
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('sc_user')
  }, [])

  // Demo login — one click, no password needed
  const setDemoUser = useCallback((userData) => {
    setUser(userData)
    localStorage.setItem('sc_user', JSON.stringify(userData))
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, setDemoUser, isAdmin: user?.isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
