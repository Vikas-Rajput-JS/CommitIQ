import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { AlertCircle, Github } from 'lucide-react'

// Components
import Header from './components/Header'
import Auth from './components/Auth'
import StatusGenerator from './components/StatusGenerator'
import StatusHistory from './components/StatusHistory'
import AnalyticsView from './components/AnalyticsView'
import CoordinatorView from './components/CoordinatorView'
import ProjectDashboard from './components/ProjectDashboard'
import SettingsModal from './components/SettingsModal'

const API_BASE = import.meta.env.VITE_API_BASE

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)
  const [isRegistering, setIsRegistering] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [view, setView] = useState('generate') // 'generate', 'history', 'analytics', 'coordinator', or 'dashboard'
  const [selectedStatus, setSelectedStatus] = useState(null)

  // Analytics State
  const [analyticsData, setAnalyticsData] = useState(null)
  const [startDate, setStartDate] = useState(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0])
  const [analyticsLoading, setAnalyticsLoading] = useState(false)

  // Coordinator State
  const [projects, setProjects] = useState([])
  const [currentProject, setCurrentProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [coordinatorLoading, setCoordinatorLoading] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')
  const [newProjectRequirements, setNewProjectRequirements] = useState('')
  const [manualTaskTitle, setManualTaskTitle] = useState('')
  const [manualTaskDeadline, setManualTaskDeadline] = useState('')
  const [manualTaskPriority, setManualTaskPriority] = useState('medium')
  const [manualTaskCategory, setManualTaskCategory] = useState('feature')
  const [expandedTasks, setExpandedTasks] = useState(new Set())
  const [verificationWarning, setVerificationWarning] = useState(null) // { taskId, reason, previousStatus }
  const [isVerifying, setIsVerifying] = useState(false)
  const [processingTask, setProcessingTask] = useState("")
  const [showSettings, setShowSettings] = useState(false)

  const [statusType, setStatusType] = useState('EOD')
  const [devName, setDevName] = useState(user?.username || '')

  const [repos, setRepos] = useState([])
  const [selectedRepo, setSelectedRepo] = useState(null)

  const [loading, setLoading] = useState(false)
  const [statusReport, setStatusReport] = useState('')
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (user) {
      fetchRepos()
      fetchHistory()
      fetchProjects()
      if (!devName) setDevName(user.username)
    }
  }, [user])

  const fetchRepos = async () => {
    try {
      const response = await axios.get(`${API_BASE}/status/repos`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setRepos(response.data)
      if (response.data.length === 0) {
        setError('No repositories found. Check server configuration.')
      }
    } catch (err) {
      console.error('Failed to fetch repos', err)
      setError(err.response?.data?.error || 'Failed to fetch repositories')
    }
  }

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE}/status/history/${user.userId}`)
      setHistory(response.data)
    } catch (err) {
      console.error('Failed to fetch history', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, { username, password })
      const userData = { ...response.data, userId: parseJwt(response.data.token).userId }
      setUser(userData)
      setDevName(userData.username)
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', response.data.token)
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post(`${API_BASE}/auth/register`, { username, password })
      setIsRegistering(false)
      setSuccess('Registration successful! Please login.')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    setError("")
    setSuccess("")
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const handleGenerate = async () => {
    if (!selectedRepo) return setError('Please select a repository')
    setLoading(true)
    setError('')
    setStatusReport('')
    try {
      const response = await axios.post(`${API_BASE}/status/generate`, {
        owner: selectedRepo.owner,
        repo: selectedRepo.name,
        userName: devName,
        projectName: selectedRepo.name,
        type: statusType,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setStatusReport(response.data.statusReport)
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleImproveGrammar = async () => {
    setLoading(true)
    try {
      const response = await axios.post(`${API_BASE}/status/improve`, {
        content: statusReport
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setStatusReport(response.data.improved)
    } catch (err) {
      setError('Failed to improve grammar')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveStatus = async () => {
    if (!statusReport || !selectedRepo) return
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/status/save`, {
        userId: user.userId,
        repoName: selectedRepo.name,
        content: statusReport
      })
      setSuccess('Status saved successfully!')
      fetchHistory()
    } catch (err) {
      setError('Failed to save status')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteStatus = async (id) => {
    if (!window.confirm('Are you sure you want to delete this status?')) return
    try {
      await axios.delete(`${API_BASE}/status/${id}`)
      setSuccess('Status deleted successfully')
      fetchHistory()
      if (selectedStatus?._id === id) setSelectedStatus(null)
    } catch (err) {
      setError('Failed to delete status')
    }
  }

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_BASE}/projects`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setProjects(response.data)
      if (currentProject) {
        const updated = response.data.find(p => p._id === currentProject._id)
        if (updated) setCurrentProject(updated)
      }
    } catch (err) {
      console.error('Failed to fetch projects')
    }
  }

  const handleConnectRepo = async (repoFullName) => {
    if (!currentProject) return
    try {
      const response = await axios.patch(`${API_BASE}/projects/${currentProject._id}/repo`,
        { githubRepo: repoFullName },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      setCurrentProject(response.data)
      setProjects(prev => prev.map(p => p._id === response.data._id ? response.data : p))
      setSuccess('Repository connected to project!')
    } catch (err) {
      setError('Failed to connect repository')
    }
  }

  const handleCreateProject = async (e) => {
    e.preventDefault()
    setCoordinatorLoading(true)
    setError('')
    try {
      const response = await axios.post(`${API_BASE}/projects`,
        { name: newProjectName, requirements: newProjectRequirements },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      setProjects([response.data.project, ...projects])
      setCurrentProject(response.data.project)
      setTasks(response.data.tasks)
      setNewProjectName('')
      setNewProjectRequirements('')
      setSuccess('Project created and tasks extracted!')
    } catch (err) {
      setError('Failed to create project')
    } finally {
      setCoordinatorLoading(false)
    }
  }

  const fetchProjectTasks = async (projectId) => {
    setCoordinatorLoading(true)
    try {
      const response = await axios.get(`${API_BASE}/projects/${projectId}/tasks`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setTasks(response.data)
    } catch (err) {
      setError('Failed to fetch tasks')
    } finally {
      setCoordinatorLoading(false)
    }
  }

  const handleUpdateCollaborators = (newCollaborators) => {
    if (!currentProject) return
    const updatedProject = { ...currentProject, collaborators: newCollaborators }
    setCurrentProject(updatedProject)
    setProjects(projects.map(p => p._id === updatedProject._id ? updatedProject : p))
  }

  const handleUpdateTask = async (taskId, updates, force = false) => {
    setProcessingTask(taskId)

    // Auto-verification logic for 'completed' status
    if (updates.status === 'completed' && currentProject?.githubRepo && !force) {
      setIsVerifying(true)
      try {
        const response = await axios.post(`${API_BASE}/projects/${currentProject._id}/tasks/${taskId}/verify`, {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        if (!response.data.completed) {
          const task = tasks.find(t => t._id === taskId)
          setVerificationWarning({
            taskId,
            reason: response.data.reason,
            previousStatus: task ? task.status : 'pending'
          })
          setProcessingTask(null)
          return
        }
      } catch (err) {
        setProcessingTask(null)
        console.error('Verification failed', err)
      } finally {
        setProcessingTask(null)
        setIsVerifying(false)
      }
    }

    try {
      const response = await axios.patch(`${API_BASE}/projects/tasks/${taskId}`,
        updates,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      setTasks(tasks.map(t => t._id === taskId ? response.data : t))
      setVerificationWarning(null)
    } catch (err) {
      setError('Failed to update task')
    } finally {
      setProcessingTask(null)
      if (force) setCoordinatorLoading(false)
    }
  }

  const handleToggleTaskStatus = async (taskId, currentStatus, force = false) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending'
    handleUpdateTask(taskId, { status: newStatus }, force)
  }

  const handleAddManualTask = async (e) => {
    e.preventDefault()
    if (!manualTaskTitle || !currentProject) return
    setCoordinatorLoading(true)
    try {
      const response = await axios.post(`${API_BASE}/projects/${currentProject._id}/tasks`,
        {
          title: manualTaskTitle,
          deadline: manualTaskDeadline,
          priority: manualTaskPriority,
          category: manualTaskCategory
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      )
      setTasks([...tasks, response.data])
      setManualTaskTitle('')
      setManualTaskDeadline('')
      setSuccess('Task added with AI description!')
    } catch (err) {
      setError('Failed to add manual task')
    } finally {
      setCoordinatorLoading(false)
    }
  }

  const fetchAnalytics = async () => {
    if (!selectedRepo) return
    setAnalyticsLoading(true)
    setError('')
    try {
      const response = await axios.post(`${API_BASE}/status/analytics`, {
        owner: selectedRepo.owner,
        repo: selectedRepo.name,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString()
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setAnalyticsData(response.data)
    } catch (err) {
      setError('Failed to fetch analytics')
    } finally {
      setAnalyticsLoading(false)
    }
  }

  const toggleTaskExpansion = (taskId) => {
    setExpandedTasks(prev => {
      const next = new Set(prev)
      if (next.has(taskId)) {
        next.delete(taskId)
      } else {
        next.add(taskId)
      }
      return next
    })
  }

  function parseJwt(token) {
    try { return JSON.parse(atob(token.split('.')[1])); } catch (e) { return null; }
  }

  function parseJwt(token) {
    try { return JSON.parse(atob(token.split('.')[1])); } catch (e) { return null; }
  }

  if (!user) {
    return (
      <Auth
        isRegistering={isRegistering} setIsRegistering={setIsRegistering}
        username={username} setUsername={setUsername}
        password={password} setPassword={setPassword}
        handleLogin={handleLogin} handleRegister={handleRegister}
        loading={loading} error={error} setError={setError}
        success={success} setSuccess={setSuccess}
      />
    )
  }

  return (
    <div className="container w-full">
      <Header
        view={view}
        setView={(v) => v === 'settings' ? setShowSettings(true) : setView(v)}
        fetchAnalytics={fetchAnalytics}
        user={user}
        handleLogout={handleLogout}
      />

      <main className="view-transition" key={view}>
        {view === 'generate' ? (
          <StatusGenerator
            selectedRepo={selectedRepo} setSelectedRepo={setSelectedRepo} repos={repos}
            devName={devName} setDevName={setDevName} handleGenerate={handleGenerate}
            loading={loading} history={history} setView={setView}
            statusReport={statusReport} setStatusReport={setStatusReport}
            handleImproveGrammar={handleImproveGrammar} handleSaveStatus={handleSaveStatus}
            error={error} success={success} setSuccess={setSuccess}
          />
        ) : view === 'history' ? (
          <StatusHistory
            history={history} setSelectedStatus={setSelectedStatus}
            handleDeleteStatus={handleDeleteStatus} selectedStatus={selectedStatus}
            setSuccess={setSuccess}
          />
        ) : view === 'analytics' ? (
          <AnalyticsView
            selectedRepo={selectedRepo} startDate={startDate} setStartDate={setStartDate}
            endDate={endDate} setEndDate={setEndDate}
            analyticsLoading={analyticsLoading} fetchAnalytics={fetchAnalytics}
            analyticsData={analyticsData}
          />
        ) : view === 'coordinator' ? (
          <CoordinatorView
            processingTask={processingTask}
            projects={projects} currentProject={currentProject} setCurrentProject={setCurrentProject}
            tasks={tasks} setTasks={setTasks} coordinatorLoading={coordinatorLoading}
            fetchProjectTasks={fetchProjectTasks} repos={repos} handleConnectRepo={handleConnectRepo}
            handleCreateProject={handleCreateProject} newProjectName={newProjectName} setNewProjectName={setNewProjectName}
            newProjectRequirements={newProjectRequirements} setNewProjectRequirements={setNewProjectRequirements}
            handleAddManualTask={handleAddManualTask} manualTaskTitle={manualTaskTitle} setManualTaskTitle={setManualTaskTitle}
            manualTaskDeadline={manualTaskDeadline} setManualTaskDeadline={setManualTaskDeadline}
            manualTaskPriority={manualTaskPriority} setManualTaskPriority={setManualTaskPriority}
            manualTaskCategory={manualTaskCategory} setManualTaskCategory={setManualTaskCategory}
            handleUpdateTask={handleUpdateTask}
            handleUpdateCollaborators={handleUpdateCollaborators}
            API_BASE={API_BASE}
            handleToggleTaskStatus={handleToggleTaskStatus} expandedTasks={expandedTasks} toggleTaskExpansion={toggleTaskExpansion}
          />
        ) : (
          <ProjectDashboard
            projectId={currentProject?._id}
            projects={projects}
            repos={repos}
            handleConnectRepo={handleConnectRepo}
            setCurrentProject={setCurrentProject}
            fetchProjectTasks={fetchProjectTasks}
          />
        )}
      </main>

      {/* Verification Loading Modal */}
      {isVerifying && (
        <div className="modal-overlay">
          <div className="modal-content glass-card p-10 flex flex-col items-center justify-center text-center animate-scale-in">
            <div className="relative mb-6">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <Github className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary" size={24} />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Verifying Task</h3>
            <p className="text-gray-400 text-sm max-w-[240px]">CommitIQ Engine is checking the GitHub codebase to verify completion...</p>
          </div>
        </div>
      )}

      {/* Verification Warning Modal */}
      {verificationWarning && (
        <div className="modal-overlay">
          <div className="modal-content glass-card p-8 max-w-md animate-scale-in border-yellow-500/20">
            <div className="flex items-center gap-3 text-yellow-500 mb-4">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase tracking-tighter leading-tight">Verification Incomplete</h3>
                <p className="text-[10px] text-yellow-500/50 font-bold uppercase tracking-widest">Codebase Mismatch</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              AI check says this task might not be fully implemented or updated on the codebase yet.
              <br /><br />
              <span className="text-yellow-500/80 italic font-mono text-[11px] bg-yellow-500/5 p-4 rounded-xl block border border-yellow-500/10 mb-4">
                " {verificationWarning.reason} "
              </span>
            </p>
            <div className="flex gap-4">
              <button
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 font-bold rounded-xl transition-all text-sm uppercase tracking-widest"
                onClick={() => setVerificationWarning(null)}
              >
                Go Back
              </button>
              <button
                className="flex-1 py-3 bg-yellow-500/10 hover:bg-yellow-500 border border-yellow-500/20 text-yellow-500 hover:text-black font-black rounded-xl transition-all text-sm uppercase tracking-widest"
                onClick={() => handleUpdateTask(verificationWarning.taskId, { status: 'completed' }, true)}
              >
                Force Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <SettingsModal onClose={() => {
          setShowSettings(false);
          fetchRepos(); // Refresh repos in case token changed
        }} />
      )}
    </div>
  )
}

export default App
