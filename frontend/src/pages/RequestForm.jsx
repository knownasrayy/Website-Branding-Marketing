import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from '../config/axios'
import Navbar from '../components/Navbar'
import { FiUpload, FiX, FiSave } from 'react-icons/fi'

const RequestForm = () => {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [files, setFiles] = useState([])
  const [existingFiles, setExistingFiles] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subDivision: '',
    priority: 'Medium',
    dueDate: '',
    notes: ''
  })

  useEffect(() => {
    if (isEdit) {
      fetchRequest()
    }
  }, [id])

  const fetchRequest = async () => {
    try {
      const res = await axios.get(`/api/requests/${id}`)
      const request = res.data
      setFormData({
        title: request.title,
        description: request.description,
        subDivision: request.subDivision,
        priority: request.priority,
        dueDate: request.dueDate ? new Date(request.dueDate).toISOString().split('T')[0] : '',
        notes: request.notes || ''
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
      [e.target.name]: e.target.value
    })
  }

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files)
    setFiles([...files, ...newFiles])
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const submitData = new FormData()
      submitData.append('title', formData.title)
      submitData.append('description', formData.description)
      submitData.append('subDivision', formData.subDivision)
      submitData.append('priority', formData.priority)
      submitData.append('dueDate', formData.dueDate)
      submitData.append('notes', formData.notes)

      files.forEach((file) => {
        submitData.append('attachments', file)
      })

      if (isEdit) {
        await axios.put(`/api/requests/${id}`, submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      } else {
        await axios.post('/api/requests', submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      }

      navigate('/dashboard')
    } catch (error) {
      console.error('Error submitting request:', error)
      alert('Error submitting request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">
            {isEdit ? 'Edit Request' : 'Create New Request'}
          </h1>
          <p className="text-gray-400">Submit your request to Branding & Marketing team</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 glow-box space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Request Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all"
              placeholder="e.g., Design poster untuk event opening"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Sub Division *</label>
            <select
              name="subDivision"
              value={formData.subDivision}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all"
            >
              <option value="">Select Sub Division</option>
              <option value="Content Creator">Content Creator</option>
              <option value="Creative Design">Creative Design</option>
              <option value="Media Production">Media Production</option>
              <option value="Marketing Strategist">Marketing Strategist</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all resize-none"
              placeholder="Describe your request in detail..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Priority *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Due Date *</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-web3-purple focus:ring-2 focus:ring-web3-purple/50 transition-all resize-none"
              placeholder="Any additional information or requirements..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Attachments</label>
            <div className="space-y-4">
              {existingFiles.length > 0 && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Existing Files:</p>
                  <div className="flex flex-wrap gap-2">
                    {existingFiles.map((file, index) => (
                      <a
                        key={index}
                        href={`http://localhost:5000/${file.path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-lg text-sm text-blue-300 hover:bg-blue-500/30 transition-all"
                      >
                        {file.filename}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-web3-purple transition-all">
                <input
                  type="file"
                  id="file-upload"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*,application/pdf,.doc,.docx,video/*"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center space-y-2"
                >
                  <FiUpload className="text-3xl text-gray-400" />
                  <span className="text-sm text-gray-400">
                    Click to upload or drag and drop
                  </span>
                  <span className="text-xs text-gray-500">
                    Images, PDF, Documents, Videos (Max 10MB each)
                  </span>
                </label>
              </div>

              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between px-4 py-2 bg-white/5 rounded-lg"
                    >
                      <span className="text-sm text-gray-300">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FiX />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 px-6 py-3 glass rounded-lg font-semibold hover:glass-strong transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-web3-purple to-web3-pink rounded-lg font-semibold hover:from-web3-pink hover:to-web3-cyan transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiSave />
              <span>{loading ? 'Saving...' : isEdit ? 'Update Request' : 'Submit Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default RequestForm
