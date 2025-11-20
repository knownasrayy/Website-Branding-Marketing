import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from '../config/axios'
import Navbar from '../components/Navbar'
import { FiPlus, FiSearch, FiFilter, FiCalendar, FiTag, FiEye } from 'react-icons/fi'
import { format } from 'date-fns'

const Dashboard = () => {
  const [requests, setRequests] = useState([])
  const [filteredRequests, setFilteredRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState({
    subDivision: '',
    status: '',
    priority: ''
  })

  useEffect(() => {
    fetchRequests()
  }, [])

  useEffect(() => {
    let filtered = requests

    if (searchTerm) {
      filtered = filtered.filter(req =>
        req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filter.subDivision) {
      filtered = filtered.filter(req => req.subDivision === filter.subDivision)
    }

    if (filter.status) {
      filtered = filtered.filter(req => req.status === filter.status)
    }

    if (filter.priority) {
      filtered = filtered.filter(req => req.priority === filter.priority)
    }

    setFilteredRequests(filtered)
  }, [searchTerm, filter, requests])

  const fetchRequests = async () => {
    try {
      const res = await axios.get('/api/requests')
      setRequests(res.data)
      setFilteredRequests(res.data)
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
      'In Progress': 'bg-blue-500/20 text-blue-300 border-blue-500/50',
      Review: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
      Completed: 'bg-green-500/20 text-green-300 border-green-500/50',
      Rejected: 'bg-red-500/20 text-red-300 border-red-500/50'
    }
    return colors[status] || colors.Pending
  }

  const getPriorityColor = (priority) => {
    const colors = {
      Low: 'bg-gray-500/20 text-gray-300 border-gray-500/50',
      Medium: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
      High: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
      Urgent: 'bg-red-500/20 text-red-300 border-red-500/50'
    }
    return colors[priority] || colors.Medium
  }

  const getSubDivisionColor = (subDiv) => {
    const colors = {
      'Content Creator': 'from-pink-500 to-rose-500',
      'Creative Design': 'from-purple-500 to-indigo-500',
      'Media Production': 'from-cyan-500 to-blue-500',
      'Marketing Strategist': 'from-green-500 to-emerald-500'
    }
    return colors[subDiv] || 'from-gray-500 to-gray-600'
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-web3-purple"></div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">Request Dashboard</h1>
          <p className="text-gray-400">Manage your branding & marketing requests</p>
        </div>

        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-web3-purple/50"
            />
          </div>
          <Link
            to="/request/new"
            className="px-6 py-3 bg-gradient-to-r from-web3-purple to-web3-pink rounded-lg font-semibold hover:from-web3-pink hover:to-web3-cyan transition-all flex items-center justify-center space-x-2"
          >
            <FiPlus />
            <span>New Request</span>
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-lg">
            <FiFilter />
            <select
              value={filter.subDivision}
              onChange={(e) => setFilter({ ...filter, subDivision: e.target.value })}
              className="bg-transparent border-none outline-none"
            >
              <option value="">All Sub Divisions</option>
              <option value="Content Creator">Content Creator</option>
              <option value="Creative Design">Creative Design</option>
              <option value="Media Production">Media Production</option>
              <option value="Marketing Strategist">Marketing Strategist</option>
            </select>
          </div>
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-lg">
            <FiFilter />
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="bg-transparent border-none outline-none"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="flex items-center space-x-2 glass px-4 py-2 rounded-lg">
            <FiFilter />
            <select
              value={filter.priority}
              onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
              className="bg-transparent border-none outline-none"
            >
              <option value="">All Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center">
            <p className="text-gray-400 mb-4">No requests found</p>
            <Link
              to="/request/new"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-web3-purple to-web3-pink rounded-lg font-semibold hover:from-web3-pink hover:to-web3-cyan transition-all"
            >
              <FiPlus />
              <span>Create Your First Request</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequests.map((request) => (
              <Link
                key={request._id}
                to={`/request/${request._id}`}
                className="glass-strong rounded-xl p-6 hover:glass transition-all hover:scale-105 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getSubDivisionColor(request.subDivision)}`}>
                    {request.subDivision}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all">
                  {request.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {request.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <FiCalendar />
                    <span>{format(new Date(request.dueDate), 'MMM dd, yyyy')}</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs border ${getPriorityColor(request.priority)}`}>
                    {request.priority}
                  </span>
                </div>

                {request.attachments && request.attachments.length > 0 && (
                  <div className="flex items-center space-x-2 text-sm text-gray-400 mb-4">
                    <FiTag />
                    <span>{request.attachments.length} attachment(s)</span>
                  </div>
                )}

                <div className="flex items-center space-x-2 text-web3-purple group-hover:text-web3-pink transition-all">
                  <FiEye />
                  <span className="text-sm font-semibold">View Details</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Dashboard
