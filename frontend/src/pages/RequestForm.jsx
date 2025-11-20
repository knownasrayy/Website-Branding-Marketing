import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'
import { FiUpload, FiX, FiSave } from 'react-icons/fi'
import { motion } from 'framer-motion'
import './RequestForm.css'

const RequestForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subDivision: '',
    priority: 'Medium',
    deadline: '',
  })
  const [files, setFiles] = useState([])
  const [existingFiles, setExistingFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      fetchRequest()
    }
  }, [id])

  const fetchRequest = async () => {
    try {
      const response = await axios.get(`/requests/${id}`)
      const request = response.data.data
      setFormData({
        title: request.title,
        description: request.description,
        subDivision: request.subDivision,
        priority: request.priority,
        deadline: new Date(request.deadline).toISOString().split('T')[0],
      })
      setExistingFiles(request.attachments || [])
    } catch (error) {
      console.error('Error fetching request:', error)
      navigate('/dashboard')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files)
    setFiles([...files, ...newFiles])
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const removeExistingFile = async (filePath) => {
    setExistingFiles(existingFiles.filter((f) => f.path !== filePath))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const submitData = new FormData()
      Object.keys(formData).forEach((key) => {
        submitData.append(key, formData[key])
      })

      files.forEach((file) => {
        submitData.append('attachments', file)
      })

      if (isEdit) {
        await axios.put(`/requests/${id}`, submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
      } else {
        await axios.post('/requests', submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
      }

      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat menyimpan request')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="request-form-page">
      <Navbar />
      <div className="form-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="form-card glass"
        >
          <h1 className="form-title">{isEdit ? 'Edit Request' : 'Buat Request Baru'}</h1>

          {error && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="error-message"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="request-form">
            <div className="form-group">
              <label>Judul Request *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input"
                placeholder="Contoh: Desain Poster Event"
                required
              />
            </div>

            <div className="form-group">
              <label>Sub Divisi *</label>
              <select
                name="subDivision"
                value={formData.subDivision}
                onChange={handleChange}
                className="input"
                required
              >
                <option value="">Pilih Sub Divisi</option>
                <option value="Content Creator">Content Creator</option>
                <option value="Creative Design">Creative Design</option>
                <option value="Media Production">Media Production</option>
                <option value="Marketing Strategist">Marketing Strategist</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Prioritas *</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="form-group">
                <label>Deadline *</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="input"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Deskripsi *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input textarea"
                placeholder="Jelaskan detail request Anda..."
                rows="6"
                required
              />
            </div>

            <div className="form-group">
              <label>Lampiran (Opsional)</label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="file-upload"
                  multiple
                  onChange={handleFileChange}
                  className="file-input"
                  accept="image/*,application/pdf,.doc,.docx,video/*"
                />
                <label htmlFor="file-upload" className="file-upload-label">
                  <FiUpload /> Pilih File
                </label>
                <p className="file-hint">Maksimal 5 file, ukuran maksimal 10MB per file</p>
              </div>

              {files.length > 0 && (
                <div className="file-list">
                  {files.map((file, index) => (
                    <div key={index} className="file-item">
                      <span>{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="remove-file-btn"
                      >
                        <FiX />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {existingFiles.length > 0 && (
                <div className="file-list">
                  {existingFiles.map((file, index) => (
                    <div key={index} className="file-item existing">
                      <span>{file.originalName}</span>
                      <button
                        type="button"
                        onClick={() => removeExistingFile(file.path)}
                        className="remove-file-btn"
                      >
                        <FiX />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="btn btn-outline"
              >
                Batal
              </button>
              <motion.button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }}></div>
                ) : (
                  <>
                    <FiSave /> {isEdit ? 'Update' : 'Simpan'} Request
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default RequestForm
