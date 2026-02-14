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
            <aside>
                <div className="glass-card settings-card">
                    <h2 className="card-title"><Github size={20} /> Project Settings</h2>

                    <div className="input-group">
                        <label>Select Repository</label>
                        <select
                            value={selectedRepo ? JSON.stringify(selectedRepo) : ''}
                            onChange={(e) => setSelectedRepo(e.target.value ? JSON.parse(e.target.value) : null)}
                        >
                            <option value="">-- Select a Repo --</option>
                            {repos.map(r => (
                                <option key={r.id} value={JSON.stringify(r)}>{r.full_name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Developer Name</label>
                        <input
                            placeholder="Your Name"
                            value={devName}
                            onChange={(e) => setDevName(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={loading || !selectedRepo}
                        className="generate-btn"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                        {loading ? 'Generating...' : 'Generate Status'}
                    </button>
                </div>

                <div className="glass-card history-card" style={{ marginTop: '1.5rem' }}>
                    <h2 className="card-title"><HistoryIcon size={20} /> Recent History</h2>
                    <div className="history-list">
                        {history.length > 0 ? history.slice(0, 5).map(h => (
                            <div key={h._id} className="history-item">
                                <div className="history-meta">
                                    <strong>{h.repoName}</strong>
                                    <span>{new Date(h.date).toLocaleDateString()}</span>
                                </div>
                                <p className="history-previewText">{h.content.substring(0, 40)}...</p>
                            </div>
                        )) : <p className="empty-text">No history yet</p>}
                        {history.length > 0 && (
                            <button className="link-btn" onClick={() => setView('history')} style={{ marginTop: '0.5rem', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.8rem' }}>
                                View all history →
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            <main>
                <div className="glass-card editor-card">
                    <div className="card-header">
                        <h2 className="card-title">
                            <CheckCircle2 size={20} color="#10b981" />
                            Refine Work Status
                        </h2>
                        {statusReport && (
                            <div className="editor-actions">
                                <button onClick={handleImproveGrammar} title="Improve Grammar" className="icon-btn">
                                    <Sparkles size={18} /> Improve
                                </button>
                                <button onClick={handleSaveStatus} title="Save to Database" className="icon-btn save-btn">
                                    <Save size={18} /> Save
                                </button>
                            </div>
                        )}
                    </div>

                    {error && <div className="error-msg" style={{ marginBottom: '1rem' }}><AlertCircle size={16} /> {error}</div>}
                    {success && <div className="success-msg" style={{ marginBottom: '1rem' }}><CheckCircle2 size={16} /> {success}</div>}

                    <div className="editor-container">
                        {statusReport ? (
                            <textarea
                                className={`status-textarea ${loading ? 'animate-pulse' : ''}`}
                                value={statusReport}
                                onChange={(e) => setStatusReport(e.target.value)}
                                placeholder="Your generated status will appear here..."
                            />
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon"><Github size={48} /></div>
                                <p>Select a project and click Generate to see the magic.</p>
                            </div>
                        )}
                    </div>

                    {statusReport && (
                        <button
                            className="copy-btn"
                            onClick={() => {
                                navigator.clipboard.writeText(statusReport);
                                setSuccess('Copied to clipboard!');
                            }}
                        >
                            <Copy size={16} /> Copy to Clipboard
                        </button>
                    )}
                </div>
            </main>
        </div>
    )
}

export default StatusGenerator
