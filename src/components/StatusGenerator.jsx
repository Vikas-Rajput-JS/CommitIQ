import React from 'react'
import { Github, Loader2, Send, History as HistoryIcon, CheckCircle2, Sparkles, Save, AlertCircle, Copy } from 'lucide-react'

const StatusGenerator = ({
    selectedRepo,
    setSelectedRepo,
    repos,
    devName,
    setDevName,
    handleGenerate,
    loading,
    history,
    setView,
    statusReport,
    setStatusReport,
    handleImproveGrammar,
    handleSaveStatus,
    error,
    success,
    setSuccess
}) => {
    return (
        <div className="dashboard-grid animate-slide-up" key="generate">
            <aside className="space-y-6">
                <div className="glass-card border-primary/20 bg-primary/5">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary/20 rounded-lg text-primary">
                            <Github size={20} />
                        </div>
                        <h2 className="text-xl font-bold">Project Core</h2>
                    </div>

                    <div className="space-y-6">
                        <div className="input-group">
                            <label><Github size={14} className="text-primary" /> Repository</label>
                            <select
                                className="w-full"
                                value={selectedRepo ? JSON.stringify(selectedRepo) : ''}
                                onChange={(e) => setSelectedRepo(e.target.value ? JSON.parse(e.target.value) : null)}
                            >
                                <option value="">Select a repository...</option>
                                {repos.map(r => (
                                    <option key={r.id} value={JSON.stringify(r)} className="bg-gray-900">{r.full_name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="input-group">
                            <label><Sparkles size={14} className="text-primary" /> Developer</label>
                            <input
                                placeholder="Enter your handle..."
                                value={devName}
                                onChange={(e) => setDevName(e.target.value)}
                            />
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={loading || !selectedRepo}
                            className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-lg ${loading ? 'bg-primary/50' : 'bg-primary hover:bg-primary-dark shadow-primary/20 hover:-translate-y-1'
                                }`}
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                            {loading ? 'Assembling Data...' : 'Launch Intelligence'}
                        </button>
                    </div>
                </div>

                <div className="glass-card">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-white/10 rounded-lg text-gray-400">
                            <HistoryIcon size={20} />
                        </div>
                        <h2 className="text-xl font-bold">Pulse History</h2>
                    </div>
                    <div className="space-y-3">
                        {history.length > 0 ? history.slice(0, 4).map(h => (
                            <div key={h._id} className="group p-4 bg-white/5 border border-white/5 rounded-xl hover:bg-white/[0.08] hover:border-primary/30 transition-all cursor-pointer">
                                <div className="flex justify-between items-start mb-1">
                                    <strong className="text-xs text-white group-hover:text-primary transition-colors">{h.repoName}</strong>
                                    <span className="text-[10px] text-gray-600 font-bold">{new Date(h.date).toLocaleDateString()}</span>
                                </div>
                                <p className="text-[10px] text-gray-500 line-clamp-1 italic">{h.content}</p>
                            </div>
                        )) : (
                            <div className="text-center py-8 opacity-20">
                                <HistoryIcon size={32} className="mx-auto mb-2" />
                                <p className="text-xs font-bold uppercase tracking-widest">No Logs Found</p>
                            </div>
                        )}
                        {history.length > 0 && (
                            <button className="w-full text-center text-xs font-black text-primary hover:text-white transition-colors pt-2" onClick={() => setView('history')}>
                                DECRYPT FULL HISTORY →
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            <main>
                <div className="glass-card h-full flex flex-col min-h-[600px] border-white/5">
                    <div className="card-header flex justify-between items-center mb-8">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                                <CheckCircle2 size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-black italic tracking-tighter">INTELLIGENCE OUTPUT</h2>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">Neural Status Summary</p>
                            </div>
                        </div>
                        {statusReport && (
                            <div className="flex gap-3">
                                <button onClick={handleImproveGrammar} className="bg-white/5 hover:bg-white/10 border border-white/10 py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all">
                                    <Sparkles size={14} className="text-primary" /> Polish
                                </button>
                                <button onClick={handleSaveStatus} className="bg-primary hover:bg-primary-dark border border-primary/50 py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
                                    <Save size={14} /> Commit to Log
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 relative">
                        {error && <div className="absolute top-0 left-0 right-0 z-10 error-msg bg-red-500/10 border border-red-500/20 p-4 rounded-xl animate-scale-in text-xs font-bold"><AlertCircle size={14} /> {error}</div>}
                        {success && <div className="absolute top-0 left-0 right-0 z-10 success-msg bg-green-500/10 border border-green-500/20 p-4 rounded-xl animate-scale-in text-xs font-bold"><CheckCircle2 size={14} /> {success}</div>}

                        <div className="h-full">
                            {statusReport ? (
                                <textarea
                                    className={`status-textarea h-full min-h-[450px] p-6 bg-white/[0.02] border border-white/5 rounded-2xl focus:bg-white/[0.04] transition-all scrollbar-hide ${loading ? 'animate-pulse' : ''}`}
                                    value={statusReport}
                                    onChange={(e) => setStatusReport(e.target.value)}
                                    placeholder="Neural output pending..."
                                />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center opacity-30 gap-6 grayscale">
                                    <div className="p-8 bg-white/5 rounded-full border border-white/10 animate-float">
                                        <Github size={64} />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-black tracking-widest uppercase">Select A Target Project</p>
                                        <p className="text-xs mt-2 font-medium">To begin intelligence synthesis</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {statusReport && (
                        <button
                            className="mt-6 w-full py-4 border border-primary/30 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all flex items-center justify-center gap-3 text-primary font-black uppercase text-xs tracking-[0.2em]"
                            onClick={() => {
                                navigator.clipboard.writeText(statusReport);
                                setSuccess('Copied to system buffer!');
                                setTimeout(() => setSuccess(null), 2000);
                            }}
                        >
                            <Copy size={16} /> Sync to Clipboard
                        </button>
                    )}
                </div>
            </main>
        </div>
    )
}

export default StatusGenerator
