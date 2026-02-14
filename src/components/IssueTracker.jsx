import React from 'react';
import { AlertCircle, CheckCircle2, Tag } from 'lucide-react';

const IssueTracker = ({ issues }) => {
    if (!issues) return <div className="text-center py-8 text-gray-500">Connect GitHub to see issues.</div>;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <AlertCircle size={20} className="text-primary" />
                    GitHub Issues
                </h3>
            </div>

            <div className="grid gap-3">
                {issues.map(issue => (
                    <div key={issue.id} className="glass-card p-4 border border-white/5 hover:border-white/10 transition-all">
                        <div className="flex items-start gap-3">
                            <span className={issue.status === 'open' ? 'text-green-500' : 'text-purple-500'}>
                                {issue.status === 'open' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                            </span>
                            <div className="flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <h4 className="font-semibold text-sm">{issue.title}</h4>
                                    <span className="text-xs text-gray-500 font-mono">#{issue.number}</span>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {issue.labels.map(label => (
                                        <span key={label} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 flex items-center gap-1">
                                            <Tag size={8} />
                                            {label}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3 mt-3">
                                    {issue.assignee && (
                                        <span className="text-xs text-gray-500">Assignee: {issue.assignee}</span>
                                    )}
                                    <span className="text-xs text-gray-500">Opened: {new Date(issue.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IssueTracker;
