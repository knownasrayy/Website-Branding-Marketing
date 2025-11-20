import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiLogOut, FiPlus, FiHome, FiUser } from 'react-icons/fi'
import { motion } from 'framer-motion'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="brand-gradient">Branding & Marketing</span>
            <span className="brand-subtitle">Ini Lho ITS! 2026</span>
          </motion.div>
        </Link>

        <div className="navbar-menu">
          <Link to="/dashboard" className="nav-link">
            <FiHome /> Dashboard
          </Link>
          <Link to="/request/new" className="nav-link btn-primary">
            <FiPlus /> Request Baru
          </Link>
          
          <div className="user-menu">
            <div className="user-info">
              <FiUser />
              <span>{user?.name}</span>
            </div>
            <button onClick={handleLogout} className="btn-outline logout-btn">
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
