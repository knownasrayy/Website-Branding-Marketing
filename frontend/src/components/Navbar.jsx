import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiLogOut, FiPlus, FiHome } from 'react-icons/fi'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="glass-strong border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-web3-purple to-web3-pink rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold">B&M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">Branding & Marketing</h1>
              <p className="text-xs text-gray-400">Ini Lho ITS! 2026</p>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              to="/dashboard"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg glass hover:glass-strong transition-all"
            >
              <FiHome />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/request/new"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-web3-purple to-web3-pink hover:from-web3-pink hover:to-web3-cyan transition-all"
            >
              <FiPlus />
              <span>New Request</span>
            </Link>
            <div className="flex items-center space-x-3 px-4 py-2 rounded-lg glass">
              <div className="text-right">
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.division}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg glass hover:glass-strong transition-all"
            >
              <FiLogOut />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
