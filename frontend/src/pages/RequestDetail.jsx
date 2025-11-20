import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from '../config/axios'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import { FiCalendar, FiTag, FiUser, FiEdit, FiTrash2, FiDownload, FiArrowLeft } from 'react-icons/fi'
import { format } from 'date-fns'

const RequestDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchRequest()
  }, [id])

  const fetchRequest = async () => {
    try {
      const res = await axios.get(`/api/requests/${id}`)
      setRequest(res.data)
    } catch (error) {
      console.error('Error fetching request:', error)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this request?')) {
      return
    }

    setDeleting(true)
    try {
      await axios.delete(`/api/requests/${id}`)
      navigate('/dashboard')
    } catch (error) {
      console.error('Error deleting request:', error)
      alert('Error deleting request. Please try again.')
    } finally {
      setDeleting(false)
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

  if (!request) {
    return null
  }

  const canEdit = user?.role === 'admin' || (request.requester && (request.requester._id?.toString() === user?.id?.toString() || request.requester.toString() === user?.id?.toString()))

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-2 text-gray-400 hover:text-white mb-6 transition-all"
        >
          <FiArrowLeft />
          <span>Back to Dashboard</span>
        </Link>

        <div className="glass-strong rounded-2xl p-8 glow-box space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${getSubDivisionColor(request.subDivision)}`}>
                  {request.subDivision}
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getPriorityColor(request.priority)}`}>
                  {request.priority}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gradient mb-4">{request.title}</h1>
            </div>
            {canEdit && (
              <div className="flex space-x-2">
                <Link
                  to={`/request/${id}/edit`}
                  className="p-3 glass rounded-lg hover:glass-strong transition-all"
                >
                  <FiEdit />
                </Link>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="p-3 glass rounded-lg hover:glass-strong transition-all text-red-400 hover:text-red-300 disabled:opacity-50"
                >
                  <FiTrash2 />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-t border-white/10">
            <div className="flex items-center space-x-3">
              <FiUser className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-400">Requester</p>
                <p className="font-semibold">{request.requester.name}</p>
                <p className="text-sm text-gray-400">{request.requesterDivision}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FiCalendar className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-400">Due Date</p>
                <p className="font-semibold">{format(new Date(request.dueDate), 'MMMM dd, yyyy')}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FiCalendar className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-400">Created</p>
                <p className="font-semibold">{format(new Date(request.createdAt), 'MMMM dd, yyyy')}</p>
              </div>
            </div>
            {request.assignedTo && (
              <div className="flex items-center space-x-3">
                <FiUser className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Assigned To</p>
                  <p className="font-semibold">{request.assignedTo}</p>
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Description</h2>
            <div className="glass rounded-lg p-6">
              <p className="text-gray-300 whitespace-pre-wrap">{request.description}</p>
            </div>
          </div>

          {request.notes && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Additional Notes</h2>
              <div className="glass rounded-lg p-6">
                <p className="text-gray-300 whitespace-pre-wrap">{request.notes}</p>
              </div>
            </div>
          )}

          {request.attachments && request.attachments.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <FiTag />
                <span>Attachments ({request.attachments.length})</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {request.attachments.map((file, index) => (
                  <a
                    key={index}
                    href={`http://localhost:5000/${file.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass rounded-lg p-4 hover:glass-strong transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-web3-purple to-web3-pink rounded-lg flex items-center justify-center">
                        <FiDownload className="text-white" />
                      </div>
                      <div>
                        <p className="font-semibold group-hover:text-gradient transition-all">{file.filename}</p>
                        <p className="text-xs text-gray-400">{file.mimetype}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default RequestDetail
