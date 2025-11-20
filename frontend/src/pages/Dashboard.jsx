import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import { FiPlus, FiSearch, FiFilter, FiClock, FiUser, FiTag } from 'react-icons/fi'
import { motion } from 'framer-motion'
import './Dashboard.css'

const Dashboard = () => {
  const { user } = useAuth()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterSubDivision, setFilterSubDivision] = useState('')

  useEffect(() => {
    fetchRequests()
  }, [filterStatus, filterSubDivision])

  const fetchRequests = async () => {
    try {
      const params = {}
      if (filterStatus) params.status = filterStatus
      if (filterSubDivision) params.subDivision = filterSubDivision

      const response = await axios.get('/requests', { params })
      setRequests(response.data.data)
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'rgba(255, 193, 7, 0.2)',
      'In Progress': 'rgba(0, 123, 255, 0.2)',
      Review: 'rgba(102, 126, 234, 0.2)',
      Completed: 'rgba(40, 167, 69, 0.2)',
      Rejected: 'rgba(220, 53, 69, 0.2)',
    }
    return colors[status] || 'rgba(255, 255, 255, 0.1)'
  }

  const getPriorityColor = (priority) => {
    const colors = {
      Low: '#4facfe',
      Medium: '#f093fb',
      High: '#f5576c',
      Urgent: '#ff006e',
    }
    return colors[priority] || '#667eea'
  }

  const filteredRequests = requests.filter((request) =>
    request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const subDivisions = ['Content Creator', 'Creative Design', 'Media Production', 'Marketing Strategist']
  const statuses = ['Pending', 'In Progress', 'Review', 'Completed', 'Rejected']

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="dashboard-header"
        >
          <div>
            <h1 className="dashboard-title">Request Dashboard</h1>
            <p className="dashboard-subtitle">Kelola semua request Branding & Marketing Anda</p>
          </div>
          <Link to="/request/new" className="btn btn-primary">
            <FiPlus /> Request Baru
          </Link>
        </motion.div>

        <div className="dashboard-filters glass">
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Cari request..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
            />
          </div>

          <div className="filter-group">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="">Semua Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filterSubDivision}
              onChange={(e) => setFilterSubDivision(e.target.value)}
              className="input"
            >
              <option value="">Semua Sub Divisi</option>
              {subDivisions.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="requests-grid">
          {filteredRequests.length === 0 ? (
            <div className="empty-state glass">
              <p>Tidak ada request ditemukan</p>
              <Link to="/request/new" className="btn btn-primary">
                <FiPlus /> Buat Request Pertama
              </Link>
            </div>
          ) : (
            filteredRequests.map((request, index) => (
              <motion.div
                key={request._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="request-card card"
              >
                <Link to={`/request/${request._id}`} className="card-link">
                  <div className="card-header">
                    <h3 className="card-title">{request.title}</h3>
                    <span
                      className="status-badge"
                      style={{ background: getStatusColor(request.status) }}
                    >
                      {request.status}
                    </span>
                  </div>

                  <p className="card-description">{request.description.substring(0, 120)}...</p>

                  <div className="card-meta">
                    <div className="meta-item">
                      <FiTag style={{ color: getPriorityColor(request.priority) }} />
                      <span>{request.subDivision}</span>
                    </div>
                    <div className="meta-item">
                      <FiClock />
                      <span>{new Date(request.deadline).toLocaleDateString('id-ID')}</span>
                    </div>
                    <div className="meta-item">
                      <FiUser />
                      <span>{request.requesterName}</span>
                    </div>
                  </div>

                  <div className="priority-indicator" style={{ background: getPriorityColor(request.priority) }}></div>
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
