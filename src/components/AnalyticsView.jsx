import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { BarChart3, Calendar, Loader2, AlertCircle, Sparkles } from 'lucide-react'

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
        <div className="analytics-view animate-fade-in" key="analytics">
            <div className="glass-card border-white/5 bg-white/5 mb-8 p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/20 rounded-2xl border border-primary/20 text-primary">
                            <BarChart3 size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent italic">
                                REPOSITORY INSIGHTS
                            </h2>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Data synthesis for {selectedRepo?.name || 'Target'}</p>
                        </div>
                    </div>

                    {selectedRepo && (
                        <div className="flex flex-wrap items-center gap-4 p-2 bg-black/20 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-3 px-4 py-2 border-r border-white/5">
                                <Calendar size={14} className="text-primary" />
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="bg-transparent border-none p-0 w-28 text-xs font-bold focus:shadow-none"
                                />
                            </div>
                            <div className="flex items-center gap-3 px-4 py-2">
                                <Calendar size={14} className="text-primary" />
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="bg-transparent border-none p-0 w-28 text-xs font-bold focus:shadow-none"
                                />
                            </div>
                            <button
                                className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${analyticsLoading ? 'bg-primary/50' : 'bg-primary hover:bg-primary-dark shadow-lg shadow-primary/20 hover:-translate-y-0.5'
                                    }`}
                                onClick={fetchAnalytics}
                                disabled={analyticsLoading}
                            >
                                {analyticsLoading ? <Loader2 className="animate-spin" size={14} /> : 'Sync'}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {!selectedRepo ? (
                <div className="glass-card h-[400px] flex flex-col items-center justify-center gap-6 opacity-30 grayscale saturate-0">
                    <AlertCircle size={64} className="animate-pulse" />
                    <div className="text-center">
                        <p className="text-lg font-black tracking-widest uppercase">Target Not Defined</p>
                        <p className="text-xs mt-2 font-medium">Select a repository from Dashboard to initialize</p>
                    </div>
                </div>
            ) : analyticsLoading ? (
                <div className="glass-card h-[400px] flex flex-col items-center justify-center gap-6 border-primary/20">
                    <div className="relative">
                        <Loader2 size={64} className="text-primary animate-spin" />
                        <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse" />
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-black tracking-widest uppercase animate-pulse">Scanning GitHub Nodes</p>
                        <p className="text-xs mt-2 font-medium italic">Fetching commit patterns and engagement logs...</p>
                    </div>
                </div>
            ) : analyticsData ? (
                <div className="space-y-8 animate-slide-up">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div className="glass-card p-8 border-white/5 bg-white/[0.02] group hover:bg-primary/5 transition-all">
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-2">Total Signals</p>
                            <div className="text-4xl font-black text-white group-hover:text-primary transition-colors">{analyticsData.totalCommits}</div>
                        </div>
                        <div className="glass-card p-8 border-white/5 bg-white/[0.02] group hover:bg-primary/5 transition-all">
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-2">Signal Frequency</p>
                            <div className="text-4xl font-black text-white group-hover:text-primary transition-colors">
                                {(analyticsData.totalCommits / Math.max(1, analyticsData.chartData.length)).toFixed(1)}
                            </div>
                        </div>
                        <div className="glass-card p-8 border-white/5 bg-white/[0.02] group hover:bg-primary/5 transition-all">
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-2">Active Cycles</p>
                            <div className="text-4xl font-black text-white group-hover:text-primary transition-colors">
                                {analyticsData.chartData.filter(d => d.commits > 0).length}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="glass-card p-8 border-white/5 min-h-[450px] flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                                    <BarChart3 size={20} />
                                </div>
                                <h3 className="text-lg font-black uppercase tracking-widest italic">Temporal Activity</h3>
                            </div>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer>
                                    <LineChart data={analyticsData.chartData}>
                                        <defs>
                                            <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            stroke="#475569"
                                            fontSize={10}
                                            fontWeight="bold"
                                            tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis stroke="#475569" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <Line type="monotone" dataKey="commits" stroke="var(--primary)" strokeWidth={4} dot={{ fill: 'var(--primary)', r: 5, strokeWidth: 0 }} activeDot={{ r: 8, fill: '#fff' }} fillOpacity={1} fill="url(#colorCommits)" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="glass-card p-8 border-white/5 min-h-[450px] flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <Sparkles size={20} />
                                </div>
                                <h3 className="text-lg font-black uppercase tracking-widest italic">Engagement Spread</h3>
                            </div>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer>
                                    <BarChart data={analyticsData.chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            stroke="#475569"
                                            fontSize={10}
                                            fontWeight="bold"
                                            tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis stroke="#475569" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '12px', fontWeight: 'bold' }}
                                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        />
                                        <Bar dataKey="commits" fill="var(--primary)" radius={[8, 8, 0, 0]} barSize={24} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="glass-card h-[400px] flex flex-col items-center justify-center gap-6 opacity-30 grayscale">
                    <BarChart3 size={64} />
                    <div className="text-center">
                        <p className="text-lg font-black tracking-widest uppercase">No Active Signals</p>
                        <p className="text-xs mt-2 font-medium italic">Adjust target temporal range</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AnalyticsView
