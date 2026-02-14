import React from 'react';
import { Users, GitCommit, Star, GitBranch, AlertCircle, Eye } from 'lucide-react';

const ProjectOverview = ({ githubData, project }) => {
    if (!githubData || !githubData.stats) return (
        <div className="glass-card p-6 h-full flex items-center justify-center">
            <p className="text-gray-400">Connect a GitHub repository to see overview stats.</p>
        </div>
    );

    const { stats } = githubData;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <StatCard icon={<Star className="text-yellow-400" />} label="Stars" value={stats.stars} />
                <StatCard icon={<GitBranch className="text-blue-400" />} label="Forks" value={stats.forks} />
                <StatCard icon={<AlertCircle className="text-red-400" />} label="Open Issues" value={stats.openIssues} />
                <StatCard icon={<Eye className="text-purple-400" />} label="Watchers" value={stats.watchers} />
                <StatCard icon={<Users className="text-green-400" />} label="Contributors" value={stats.contributors.length} />
                <StatCard icon={<GitCommit className="text-orange-400" />} label="Commits" value={githubData.commits?.length || 0} />
            </div>

            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Users size={20} className="text-primary" />
                    Top Contributors
                </h3>
                <div className="flex flex-wrap gap-4">
                    {stats.contributors.slice(0, 5).map(c => (
                        <div key={c.login} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                            <img src={c.avatar} alt={c.login} className="w-8 h-8 rounded-full" />
                            <div>
                                <p className="text-sm font-medium">{c.login}</p>
                                <p className="text-xs text-gray-400">{c.contributions} commits</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="glass-card p-4 border border-white/5 hover:border-white/20 transition-all">
        <div className="flex items-center gap-3 mb-1">
            {icon}
            <span className="text-gray-400 text-sm">{label}</span>
        </div>
        <div className="text-2xl font-bold">{value}</div>
    </div>
);

export default ProjectOverview;
