import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'
import { FiEdit, FiTrash2, FiDownload, FiClock, FiUser, FiTag, FiMessageSquare, FiSend } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import './RequestDetail.css'

const RequestDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [noteText, setNoteText] = useState('')
  const [addingNote, setAddingNote] = useState(false)

  useEffect(() => {
    fetchRequest()
  }, [id])

  const fetchRequest = async () => {
    try {
      const response = await axios.get(`/requests/${id}`)
      setRequest(response.data.data)
    } catch (error) {
      console.error('Error fetching request:', error)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus request ini?')) {
      return
    }

    try {
      await axios.delete(`/requests/${id}`)
      navigate('/dashboard')
    } catch (error) {
      alert('Gagal menghapus request')
    }
  }

  const handleAddNote = async (e) => {
    e.preventDefault()
    if (!noteText.trim()) return

    setAddingNote(true)
    try {
      await axios.post(`/requests/${id}/notes`, { text: noteText })
      setNoteText('')
      fetchRequest()
    } catch (error) {
      alert('Gagal menambahkan catatan')
    } finally {
      setAddingNote(false)
    }
  }

  const downloadFile = (file) => {
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/../${file.path}`, '_blank')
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

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="spinner"></div>
      </div>
    )
  }

  if (!request) {
    return null
  }

  const canEdit = user?.role === 'admin' || request.requester._id === user?.id

  return (
    <div className="request-detail-page">
      <Navbar />
      <div className="detail-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="detail-card glass"
        >
          <div className="detail-header">
            <div>
              <h1 className="detail-title">{request.title}</h1>
              <div className="detail-badges">
                <span className="status-badge" style={{ background: getStatusColor(request.status) }}>
                  {request.status}
                </span>
                <span className="priority-badge" style={{ color: getPriorityColor(request.priority) }}>
                  {request.priority} Priority
                </span>
              </div>
            </div>
            {canEdit && (
              <div className="detail-actions">
                <Link to={`/request/${id}/edit`} className="btn btn-outline">
                  <FiEdit /> Edit
                </Link>
                <button onClick={handleDelete} className="btn btn-secondary">
                  <FiTrash2 /> Hapus
                </button>
              </div>
            )}
          </div>

          <div className="detail-content">
            <div className="detail-section">
              <h3>Deskripsi</h3>
              <p>{request.description}</p>
            </div>

            <div className="detail-grid">
              <div className="detail-item">
                <FiTag />
                <div>
                  <span className="label">Sub Divisi</span>
                  <span className="value">{request.subDivision}</span>
                </div>
              </div>
              <div className="detail-item">
                <FiClock />
                <div>
                  <span className="label">Deadline</span>
                  <span className="value">{new Date(request.deadline).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
              </div>
              <div className="detail-item">
                <FiUser />
                <div>
                  <span className="label">Requester</span>
                  <span className="value">{request.requesterName} ({request.requesterDivision})</span>
                </div>
              </div>
              <div className="detail-item">
                <FiClock />
                <div>
                  <span className="label">Dibuat</span>
                  <span className="value">{new Date(request.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </div>

            {request.attachments && request.attachments.length > 0 && (
              <div className="detail-section">
                <h3>Lampiran ({request.attachments.length})</h3>
                <div className="attachments-list">
                  {request.attachments.map((file, index) => (
                    <div key={index} className="attachment-item">
                      <span>{file.originalName}</span>
                      <button onClick={() => downloadFile(file)} className="btn btn-outline">
                        <FiDownload /> Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="detail-section">
              <h3>
                <FiMessageSquare /> Catatan ({request.notes?.length || 0})
              </h3>
              
              <form onSubmit={handleAddNote} className="note-form">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className="input textarea"
                  placeholder="Tambah catatan..."
                  rows="3"
                />
                <button type="submit" className="btn btn-primary" disabled={addingNote || !noteText.trim()}>
                  <FiSend /> {addingNote ? 'Mengirim...' : 'Tambah Catatan'}
                </button>
              </form>

              {request.notes && request.notes.length > 0 && (
                <div className="notes-list">
                  {request.notes.map((note, index) => (
                    <div key={index} className="note-item">
                      <div className="note-header">
                        <strong>{note.authorName || note.author?.name}</strong>
                        <span>{new Date(note.createdAt).toLocaleString('id-ID')}</span>
                      </div>
                      <p>{note.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RequestDetail
