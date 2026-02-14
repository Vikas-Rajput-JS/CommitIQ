import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Loader2, RefreshCcw, Github, Sparkles, FileText } from 'lucide-react';
import ProjectOverview from './ProjectOverview';
import MilestoneTracker from './MilestoneTracker';
import IssueTracker from './IssueTracker';
import ThirdPartyIntegrations from './ThirdPartyIntegrations';
import CodeInsightsView from './CodeInsightsView';
import DailyBrief from './DailyBrief';
import SkillMatrix from './SkillMatrix';
import LeadAlerts from './LeadAlerts';
import ReleaseNotesModal from './ReleaseNotesModal';
import HealthGauge from './HealthGauge';
import RiskHotspots from './RiskHotspots';
import ClientReportModal from './ClientReportModal';

const API_BASE = import.meta.env.VITE_API_BASE;

const ProjectDashboard = ({
    projectId,
    projects,
    repos,
    handleConnectRepo,
    setCurrentProject,
    fetchProjectTasks
}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [showReleaseNotes, setShowReleaseNotes] = useState(false);
    const [showClientReport, setShowClientReport] = useState(false);
    const [expertise, setExpertise] = useState([]);
    const [health, setHealth] = useState(null);
    const [risks, setRisks] = useState('');

    const fetchDashboardData = async (isRefresh = false) => {
        if (!projectId) return;
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        try {
            const response = await axios.get(`${API_BASE}/projects/${projectId}/dashboard`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setData(response.data);

            // Fetch analytics data
            if (response.data.project) {
                const [expRes, healthRes, riskRes] = await Promise.all([
                    response.data.project.githubRepo ?
                        axios.get(`${API_BASE}/projects/${projectId}/stats/expertise`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }) :
                        Promise.resolve({ data: [] }),
                    axios.get(`${API_BASE}/projects/${projectId}/analytics/health`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }),
                    axios.get(`${API_BASE}/projects/${projectId}/analytics/risks`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
                ]);
                setExpertise(expRes.data);
                setHealth(healthRes.data);
                setRisks(riskRes.data.risks);
            }
        } catch (err) {
            console.error('Failed to fetch dashboard data', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        if (projectId) {
            fetchDashboardData();
        } else {
            setData(null);
        }
    }, [projectId]);

    const handleToggleMilestone = async (milestoneId, currentStatus) => {
        const newStatus = currentStatus === 'completed' ? 'upcoming' : 'completed';
        try {
            await axios.patch(`${API_BASE}/projects/milestones/${milestoneId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            setData(prev => ({
                ...prev,
                milestones: prev.milestones.map(m => m._id === milestoneId ? { ...m, status: newStatus } : m)
            }));
        } catch (err) {
            console.error('Failed to update milestone');
        }
    };

    const handleAddMilestone = async (milestoneData) => {
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/milestones`, milestoneData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setData(prev => ({
                ...prev,
                milestones: [...prev.milestones, response.data]
            }));
        } catch (err) {
            console.error('Failed to add milestone');
        }
    };

    const handleAddIntegration = async (integrationData) => {
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/integrations`, integrationData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setData(prev => ({
                ...prev,
                integrations: [...prev.integrations, response.data]
            }));
        } catch (err) {
            console.error('Failed to add integration');
        }
    };

    if (!projectId) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-6 animate-fade-in">
            <div className="glass-card p-10 text-center max-w-lg border-primary/20">
                <LayoutDashboard size={64} className="text-primary/40 mx-auto mb-6" />
                <h2 className="text-2xl font-bold mb-4">No Project Selected</h2>
                <p className="text-gray-400 mb-8">Select a project from the dropdown above to view its real-time analytics, tasks, and milestones.</p>
                <select
                    className="w-full glass-card p-3 outline-none cursor-pointer border-primary/30 text-primary font-bold"
                    value=""
                    onChange={(e) => {
                        const p = projects.find(proj => proj._id === e.target.value);
                        setCurrentProject(p);
                        if (p) fetchProjectTasks(p._id);
                    }}
                >
                    <option value="">Select a Project to Start</option>
                    {projects.map(p => (
                        <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                </select>
            </div>
        </div>
    );

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <Loader2 size={48} className="text-primary animate-spin" />
            <p className="text-gray-400 font-medium">Assembling Dashboard Data...</p>
        </div>
    );

    if (!data) return (
        <div className="text-center py-20 text-gray-500">
            <p>Failed to load dashboard.</p>
            <button onClick={() => fetchDashboardData()} className="mt-4 text-primary hover:underline">Retry</button>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <select
                            className="bg-transparent text-3xl font-bold tracking-tight border-none outline-none cursor-pointer text-white focus:text-primary transition-colors"
                            value={projectId}
                            onChange={(e) => {
                                const p = projects.find(proj => proj._id === e.target.value);
                                setCurrentProject(p);
                                if (p) fetchProjectTasks(p._id);
                            }}
                        >
                            {projects.map(p => (
                                <option key={p._id} value={p._id} className="text-lg bg-gray-900">{p.name}</option>
                            ))}
                        </select>
                    </div>

                    {data.project.githubRepo ? (
                        <div className="flex items-center gap-2 text-gray-400">
                            <Github size={16} />
                            <span>{data.project.githubRepo}</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1.5 rounded-lg">
                            <span className="text-xs font-bold text-yellow-500 uppercase tracking-wider">No Repository Connected</span>
                            <select
                                className="bg-transparent text-xs outline-none cursor-pointer border-none text-white hover:text-primary"
                                value=""
                                onChange={(e) => handleConnectRepo(e.target.value)}
                            >
                                <option value="">Select GitHub Repo</option>
                                {repos.map(r => (
                                    <option key={r.id} value={r.full_name} className="bg-gray-900">{r.full_name}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setShowClientReport(true)}
                        className="p-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 transition-all border border-blue-500/20 text-blue-400 flex items-center gap-3 group whitespace-nowrap"
                    >
                        <FileText size={18} />
                        <span className="text-sm font-bold uppercase tracking-widest">Client Report</span>
                    </button>
                    <button
                        onClick={() => setShowReleaseNotes(true)}
                        className="p-3 rounded-xl bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 text-primary flex items-center gap-3 group whitespace-nowrap"
                    >
                        <Sparkles size={18} />
                        <span className="text-sm font-bold uppercase tracking-widest">Release Notes</span>
                    </button>
                    <button
                        onClick={() => fetchDashboardData(true)}
                        disabled={refreshing}
                        className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 text-primary flex items-center gap-3 group whitespace-nowrap"
                    >
                        <RefreshCcw size={20} className={refreshing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'} />
                        <span className="text-sm font-bold uppercase tracking-widest">{refreshing ? 'Syncing...' : 'Sync Data'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Overview and Issues */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <DailyBrief
                            latestCommits={data.github?.commits}
                            pendingTasks={data.tasks}
                        />
                    </section>

                    <section>
                        <ProjectOverview githubData={data.github} project={data.project} />
                    </section>

                    <section>
                        <IssueTracker issues={data.github?.issues} />
                    </section>

                    <section className="glass-card p-8 border-white/5">
                        <CodeInsightsView projectId={projectId} prs={data.github?.prs} />
                    </section>
                </div>

                {/* Right Column: Milestones and Integrations */}
                <div className="space-y-8">
                    <section>
                        <HealthGauge health={health} />
                    </section>

                    <section className="glass-card p-6 border-white/5">
                        <LeadAlerts velocity={data.velocity} />
                    </section>

                    <section>
                        <RiskHotspots risks={risks} />
                    </section>

                    <section className="glass-card p-6 border-primary/20 bg-primary/5">
                        <MilestoneTracker
                            milestones={data.milestones}
                            onToggleStatus={handleToggleMilestone}
                            onAddMilestone={handleAddMilestone}
                        />
                    </section>

                    <section>
                        <SkillMatrix contributors={expertise} />
                    </section>

                    <section>
                        <ThirdPartyIntegrations
                            integrations={data.integrations}
                            onAddIntegration={handleAddIntegration}
                        />
                    </section>
                </div>
            </div>

            {showReleaseNotes && (
                <ReleaseNotesModal
                    projectId={projectId}
                    onClose={() => setShowReleaseNotes(false)}
                />
            )}

            {showClientReport && (
                <ClientReportModal
                    projectId={projectId}
                    onClose={() => setShowClientReport(false)}
                />
            )}
        </div>
    );
};

export default ProjectDashboard;
