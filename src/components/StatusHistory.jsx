import React from 'react'
import { History as HistoryIcon, Copy } from 'lucide-react'

const StatusHistory = ({
    history,
    setSelectedStatus,
    handleDeleteStatus,
    selectedStatus,
    setSuccess
}) => {
    return (
        <div className="history-view animate-slide-up" key="history">
            <div className="glass-card full-width-card">
                <h2 className="card-title"><HistoryIcon size={20} /> Work Status History</h2>
                <div className="table-container">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Project</th>
                                <th>Preview</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(h => (
                                <tr key={h._id}>
                                    <td>{new Date(h.date).toLocaleDateString()}</td>
                                    <td>{h.repoName}</td>
                                    <td>{h.content.substring(0, 60)}...</td>
                                    <td className="table-actions">
                                        <button className="icon-btn" onClick={() => setSelectedStatus(h)}>View</button>
                                        <button className="icon-btn" onClick={() => handleDeleteStatus(h._id)} style={{ color: '#f87171' }}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {history.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                        No status history found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedStatus && (
                <div className="modal-overlay" onClick={() => setSelectedStatus(null)}>
                    <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{selectedStatus.repoName} - {new Date(selectedStatus.date).toLocaleDateString()}</h3>
                            <button onClick={() => setSelectedStatus(null)} className="close-btn">&times;</button>
                        </div>
                        <div className="modal-body">
                            <pre className="status-pre">{selectedStatus.content}</pre>
                        </div>
                        <div className="modal-footer">
                            <button
                                className="copy-btn"
                                onClick={() => {
                                    navigator.clipboard.writeText(selectedStatus.content);
                                    setSuccess('Copied to clipboard!');
                                }}
                            >
                                <Copy size={16} /> Copy Content
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default StatusHistory
