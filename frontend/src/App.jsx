import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import RequestForm from './pages/RequestForm'
import RequestDetail from './pages/RequestDetail'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/request/new"
            element={
              <PrivateRoute>
                <RequestForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/request/:id"
            element={
              <PrivateRoute>
                <RequestDetail />
              </PrivateRoute>
            }
          />
          <Route
            path="/request/:id/edit"
            element={
              <PrivateRoute>
                <RequestForm />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
