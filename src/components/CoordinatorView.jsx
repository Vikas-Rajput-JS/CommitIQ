import React from 'react'
import { Sparkles, Github, Loader2, ChevronDown, ChevronUp, Layers, CheckCircle2, TrendingUp, Users, Shield } from 'lucide-react'
import KanbanBoard from './KanbanBoard'
import CollaboratorSettings from './CollaboratorSettings'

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
    manualTaskDeadline,
    setManualTaskDeadline,
    manualTaskPriority,
    setManualTaskPriority,
    manualTaskCategory,
    setManualTaskCategory,
    handleUpdateTask,
    handleToggleTaskStatus,
    handleUpdateCollaborators,
    API_BASE,
    expandedTasks,
    toggleTaskExpansion,
    processingTask
}) => {
    const [showTeamSettings, setShowTeamSettings] = React.useState(false)

    return (
        <div className="coordinator-view animate-slide-up" key="coordinator">
            <div className="analytics-header glass-card">
                <h2 className="card-title text-yellow-500 flex items-center gap-3">
                    <div className="p-2 bg-yellow-500/10 rounded-lg">
                        <Sparkles size={24} className="text-yellow-500" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tighter uppercase">CommitIQ Lead</span>
                        <span className="text-[10px] text-yellow-500/50 font-bold uppercase tracking-[0.2em]">Context Orchestrator</span>
                    </div>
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

                    {currentProject && (
                        <div className="flex -space-x-2 mr-2">
                            <div title={`Owner: ${currentProject.userId?.username}`} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-[10px] font-black text-primary cursor-help">
                                {currentProject.userId?.username?.[0].toUpperCase() || 'O'}
                            </div>
                            {currentProject.collaborators?.slice(0, 3).map(user => (
                                <div key={user._id} title={user.username} className="w-8 h-8 rounded-full bg-white/10 border-2 border-background flex items-center justify-center text-[10px] font-bold text-gray-400 cursor-help">
                                    {user.username[0].toUpperCase()}
                                </div>
                            ))}
                            {currentProject.collaborators?.length > 3 && (
                                <div className="w-8 h-8 rounded-full bg-white/5 border-2 border-background flex items-center justify-center text-[9px] font-bold text-gray-500">
                                    +{currentProject.collaborators.length - 3}
                                </div>
                            )}
                        </div>
                    )}

                    {currentProject && (
                        <button
                            className="bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/5 transition-all text-gray-400 hover:text-white"
                            onClick={() => setShowTeamSettings(true)}
                            title="Manage team"
                        >
                            <Users size={18} />
                        </button>
                    )}

                    <button className="refetch-btn" onClick={() => { setCurrentProject(null); setTasks([]); }}>+ New Project</button>
                </div>
            </div>

            {showTeamSettings && currentProject && (
                <CollaboratorSettings
                    project={currentProject}
                    onUpdateCollaborators={handleUpdateCollaborators}
                    onClose={() => setShowTeamSettings(false)}
                    API_BASE={API_BASE}
                />
            )}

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
                    <div className="glass-card p-6 border-yellow-500/10 bg-yellow-500/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                            <Sparkles size={120} />
                        </div>
                        <h3 className="text-xs font-bold text-yellow-500/70 mb-3 uppercase tracking-[0.2em] flex items-center gap-2">
                            <div className="w-8 h-[1px] bg-yellow-500/30" />
                            Project Intelligence Summary
                        </h3>
                        <p className="project-summary-text text-gray-300 leading-relaxed relative z-10">{currentProject.summary}</p>
                    </div>
                    <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
                        <aside className="space-y-4">
                            <div className="glass-card coordinator-card">
                                <h3 className="text-lg font-bold mb-4">Add Manual Task</h3>
                                <form onSubmit={handleAddManualTask} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Task Title</label>
                                        <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-yellow-500/50 outline-none transition-all focus:bg-white/10" placeholder="What needs to be done?" value={manualTaskTitle} onChange={(e) => setManualTaskTitle(e.target.value)} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Priority</label>
                                            <select
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-yellow-500/50 outline-none transition-all focus:bg-white/10 text-gray-300"
                                                value={manualTaskPriority}
                                                onChange={(e) => setManualTaskPriority(e.target.value)}
                                            >
                                                <option value="medium">Medium</option>
                                                <option value="low">Low</option>
                                                <option value="high">High</option>
                                                <option value="critical">Critical</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Category</label>
                                            <select
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-yellow-500/50 outline-none transition-all focus:bg-white/10 text-gray-300"
                                                value={manualTaskCategory}
                                                onChange={(e) => setManualTaskCategory(e.target.value)}
                                            >
                                                <option value="feature">Feature</option>
                                                <option value="bug">Bug</option>
                                                <option value="refactor">Refactor</option>
                                                <option value="infrastructure">Infra</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Deadline (Optional)</label>
                                        <input type="date" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-yellow-500/50 outline-none transition-all focus:bg-white/10 text-gray-300" value={manualTaskDeadline} onChange={(e) => setManualTaskDeadline(e.target.value)} />
                                    </div>
                                    <button type="submit" disabled={coordinatorLoading || !manualTaskTitle} className="w-full py-3 text-sm font-bold bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all rounded-xl disabled:opacity-50 disabled:cursor-not-allowed">
                                        {coordinatorLoading ? <Loader2 className="animate-spin mx-auto" size={20} /> : 'Add to Backlog'}
                                    </button>
                                </form>
                            </div>
                        </aside>
                        <main className="space-y-6">
                            <div className="flex justify-between items-center px-2">
                                <div className="flex items-center gap-3">
                                    <Layers size={20} className="text-primary" />
                                    <h3 className="text-xl font-black uppercase tracking-tighter">Enterprise Kanban</h3>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                        <CheckCircle2 size={14} className="text-green-500" />
                                        <span className="text-xs font-bold text-gray-400">{tasks.filter(t => t.status === 'completed').length} / {tasks.length}</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                        <TrendingUp size={14} className="text-primary" />
                                        <span className="text-xs font-bold text-gray-400">Velocity: {tasks.length ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0}%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="kanban-container">
                                {tasks.length === 0 && !coordinatorLoading ? (
                                    <div className="glass-card flex flex-col items-center justify-center p-20 text-center border-dashed border-white/10 opacity-50">
                                        <Sparkles size={48} className="text-primary/40 mb-4" />
                                        <p className="text-lg font-bold">No tasks at the moment</p>
                                        <p className="text-sm text-gray-500">Add a manual task or let CommitIQ Lead extract them from your requirements.</p>
                                    </div>
                                ) : (
                                    <KanbanBoard
                                        tasks={tasks}
                                        onUpdateTask={handleUpdateTask}
                                        processingTask={processingTask}
                                    />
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
