import React from 'react'
import { Sparkles, Github, Loader2, ChevronDown, ChevronUp } from 'lucide-react'

const CoordinatorView = ({
    projects,
    currentProject,
    setCurrentProject,
    tasks,
    setTasks,
    coordinatorLoading,
    fetchProjectTasks,
    repos,
    handleConnectRepo,
    handleCreateProject,
    newProjectName,
    setNewProjectName,
    newProjectRequirements,
    setNewProjectRequirements,
    handleAddManualTask,
    manualTaskTitle,
    setManualTaskTitle,
    handleToggleTaskStatus,
    expandedTasks,
    toggleTaskExpansion,
    processingTask
}) => {
    return (
        <div className="coordinator-view animate-slide-up" key="coordinator">
            <div className="analytics-header glass-card">
                <h2 className="card-title text-yellow-500 flex items-center gap-2">
                    <Sparkles size={20} /> RITIK BA
                </h2>
                <div className="flex gap-4 items-center">
                    <select
                        className="glass-card shadow-sm p-2 outline-none cursor-pointer"
                        value={currentProject?._id || ''}
                        onChange={(e) => {
                            const p = projects.find(proj => proj._id === e.target.value);
                            setCurrentProject(p);
                            if (p) fetchProjectTasks(p._id);
                        }}
                    >
                        <option value="">Select Project</option>
                        {projects.map(p => (
                            <option key={p._id} value={p._id}>{p.name}</option>
                        ))}
                    </select>

                    {currentProject && (
                        <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg border border-white/10">
                            <Github size={14} className="opacity-50" />
                            <select
                                className="bg-transparent border-none text-xs outline-none cursor-pointer p-0 w-auto min-w-[120px]"
                                value={currentProject.githubRepo || ''}
                                onChange={(e) => handleConnectRepo(e.target.value)}
                            >
                                <option value="">Connect Repo</option>
                                {repos.map(r => (
                                    <option key={r.id} value={r.full_name}>{r.full_name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <button className="refetch-btn" onClick={() => { setCurrentProject(null); setTasks([]); }}>+ New Project</button>
                </div>
            </div>

            {!currentProject ? (
                <div className="glass-card mt-6 p-8">
                    <h3 className="text-xl font-bold mb-4">Start New Project</h3>
                    <form onSubmit={handleCreateProject} className="space-y-4 w-full">
                        <div className="input-group w-full">
                            <label>Project Name</label>
                            <input placeholder="e.g. E-Commerce Backend" value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)} required />
                        </div>
                        <div className="input-group w-full">
                            <label>Paste Project Requirements / PRD</label>
                            <textarea className='w-full' placeholder="Paste requirements document here..." value={newProjectRequirements} onChange={(e) => setNewProjectRequirements(e.target.value)} required style={{ minHeight: '200px' }} />
                        </div>
                        <button type="submit" disabled={coordinatorLoading} className="w-full">
                            {coordinatorLoading ? <Loader2 className="animate-spin" size={20} /> : 'Process Requirements with AI'}
                        </button>
                    </form>
                </div>
            ) : (
                <div className="mt-6 space-y-6">
                    <div className="glass-card project-summary-box">
                        <h3 className="text-lg font-bold text-yellow-500 mb-2">Project Summary</h3>
                        <p className="project-summary-text">{currentProject.summary}</p>
                    </div>
                    <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
                        <aside className="space-y-4">
                            <div className="glass-card coordinator-card">
                                <h3 className="text-lg font-bold mb-4">Add Manual Task</h3>
                                <form onSubmit={handleAddManualTask} className="space-y-3">
                                    <input className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm focus:border-yellow-500/50 outline-none" placeholder="Task title..." value={manualTaskTitle} onChange={(e) => setManualTaskTitle(e.target.value)} />
                                    <button type="submit" disabled={coordinatorLoading} className="w-full py-2 text-sm">
                                        {coordinatorLoading ? <Loader2 className="animate-spin" size={16} /> : 'Add Task'}
                                    </button>
                                </form>
                            </div>
                        </aside>
                        <main className="space-y-4">
                            <h3 className="text-lg font-bold flex justify-between items-center px-2">
                                Tasks & Context
                                <span className="text-xs bg-white/10 px-2 py-1 rounded font-mono">
                                    {tasks.filter(t => t.status === 'completed').length} / {tasks.length}
                                </span>
                            </h3>
                            <div className="task-list-container">
                                {tasks.length === 0 && !coordinatorLoading && (
                                    <div className="text-center py-12 opacity-30">
                                        <Sparkles size={48} className="mx-auto mb-4" />
                                        <p>No tasks found for this project.</p>
                                    </div>
                                )}
                                {tasks.map(task => {
                                    const isExpanded = expandedTasks.has(task._id)
                                    return (
                                        <div key={task._id} className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}>
                                            <div className="flex items-start gap-4 w-full">
                                                {processingTask === task._id ? <Loader2 className="animate-spin" size={16} /> : <input
                                                    type="checkbox"
                                                    checked={task.status === 'completed'}
                                                    onChange={() => handleToggleTaskStatus(task?._id, task.status)}
                                                    className="task-checkbox"
                                                />}
                                                <div className="task-content">
                                                    <div
                                                        className="task-header cursor-pointer group"
                                                        onClick={() => toggleTaskExpansion(task._id)}
                                                    >
                                                        <div className="flex-1">
                                                            <h4 className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
                                                                {task.title}
                                                            </h4>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <span className={`task-type-badge ${task.type === 'auto' ? 'type-auto' : 'type-manual'}`}>
                                                                {task.type}
                                                            </span>
                                                            <div className="text-muted opacity-50 group-hover:opacity-100 transition-opacity">
                                                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className={`task-accordion ${isExpanded ? 'expanded' : ''}`}>
                                                        <div>
                                                            <p className="task-description">{task.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                                {coordinatorLoading && (
                                    <div className="text-center py-8 opacity-50 italic">
                                        <Loader2 className="animate-spin mx-auto mb-2" size={24} />
                                        <p className="text-sm">Processing context...</p>
                                    </div>
                                )}
                            </div>
                        </main>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CoordinatorView
