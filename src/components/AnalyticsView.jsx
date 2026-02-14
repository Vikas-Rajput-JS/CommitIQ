import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { BarChart3, Calendar, Loader2, AlertCircle } from 'lucide-react'

const AnalyticsView = ({
    selectedRepo,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    analyticsLoading,
    fetchAnalytics,
    analyticsData
}) => {
    return (
        <div className="analytics-view animate-slide-up" key="analytics">
            <div className="analytics-header glass-card">
                <h2 className="card-title"><BarChart3 size={20} /> Repository Analytics</h2>
                <div className="analytics-filters">
                    <div className="repo-picker">
                        <label>Project: </label>
                        <strong>{selectedRepo?.name || 'None'}</strong>
                    </div>
                    <div className="date-filters">
                        <div className="date-input">
                            <Calendar size={16} />
                            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <span>to</span>
                        <div className="date-input">
                            <Calendar size={16} />
                            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                        <button className="refetch-btn" onClick={fetchAnalytics} disabled={analyticsLoading}>
                            {analyticsLoading ? <Loader2 className="animate-spin" size={16} /> : 'Refetch'}
                        </button>
                    </div>
                </div>
            </div>

            {!selectedRepo ? (
                <div className="glass-card empty-state">
                    <AlertCircle size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>Please select a repository from the Dashboard to view analytics.</p>
                </div>
            ) : analyticsLoading ? (
                <div className="glass-card loading-state" style={{ textAlign: 'center', padding: '5rem' }}>
                    <Loader2 size={48} className="animate-spin" style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>Fetching insights from GitHub...</p>
                </div>
            ) : analyticsData ? (
                <>
                    <div className="stats-overview">
                        <div className="glass-card stat-card">
                            <div className="stat-item">
                                <label>Total Commits</label>
                                <div className="stat-value">{analyticsData.totalCommits}</div>
                            </div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-item">
                                <label>Daily Average</label>
                                <div className="stat-value">
                                    {(analyticsData.totalCommits / Math.max(1, analyticsData.chartData.length)).toFixed(1)}
                                </div>
                            </div>
                        </div>
                        <div className="glass-card stat-card">
                            <div className="stat-item">
                                <label>Active Days</label>
                                <div className="stat-value">
                                    {analyticsData.chartData.filter(d => d.commits > 0).length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="analytics-grid">
                        <div className="glass-card chart-card">
                            <h3 className="card-title">Commit Activity</h3>
                            <div style={{ width: '100%', flex: 1, marginTop: '1rem' }}>
                                <ResponsiveContainer>
                                    <LineChart data={analyticsData.chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            stroke="var(--text-muted)"
                                            fontSize={11}
                                            tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis stroke="var(--text-muted)" fontSize={11} axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid var(--border)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' }}
                                        />
                                        <Line type="monotone" dataKey="commits" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)', r: 4 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="glass-card chart-card">
                            <h3 className="card-title">Engagement Distribution</h3>
                            <div style={{ width: '100%', flex: 1, marginTop: '1rem' }}>
                                <ResponsiveContainer>
                                    <BarChart data={analyticsData.chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            stroke="var(--text-muted)"
                                            fontSize={11}
                                            tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis stroke="var(--text-muted)" fontSize={11} axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid var(--border)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' }}
                                        />
                                        <Bar dataKey="commits" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="glass-card empty-state">
                    <BarChart3 size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>No activity found for this date range.</p>
                </div>
            )}
        </div>
    )
}

export default AnalyticsView
