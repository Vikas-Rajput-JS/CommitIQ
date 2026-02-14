import React from 'react';
import { Clock, CheckSquare, GitCommit, ArrowRight } from 'lucide-react';

const DailyBrief = ({ latestCommits, pendingTasks }) => {
    // Determine the "Last Left Off" state
    const lastCommit = latestCommits?.[0];
    const topPendingTasks = pendingTasks?.filter(t => t.status !== 'completed').slice(0, 3);

    return (
        <div className="glass-card p-6 border-primary/20 bg-primary/5 animate-fade-in relative overflow-hidden">
            {/* Background glowing effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-[100px] rounded-full" />

            <h3 className="text-lg font-bold flex items-center gap-2 mb-6 text-white">
                <Clock size={20} className="text-primary" />
                Pick Up Where You Left Off
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                {/* Last Activity */}
                <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Latest Activity</p>
                    {lastCommit ? (
                        <div className="flex gap-4">
                            <div className="mt-1 p-2 rounded-lg bg-white/5 text-primary">
                                <GitCommit size={18} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-white line-clamp-1">{lastCommit.message}</h4>
                                <p className="text-xs text-gray-500 mt-1">
                                    Last commit by {lastCommit.author} &bull; {new Date(lastCommit.date).toLocaleDateString()}
                                </p>
                                <div className="mt-3 flex items-center gap-2 text-primary text-xs font-bold hover:gap-3 transition-all cursor-pointer">
                                    View changes <ArrowRight size={14} />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">No recent activity detected.</p>
                    )}
                </div>

                {/* Next Steps */}
                <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Priority Next Steps</p>
                    {topPendingTasks && topPendingTasks.length > 0 ? (
                        <div className="space-y-3">
                            {topPendingTasks.map(task => (
                                <div key={task._id} className="flex items-center gap-3 group">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{task.title}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">All tasks are completed! 🎉</p>
                    )}
                </div>
            </div>

            <div className="mt-8 p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                <p className="text-xs text-gray-400 italic">"Focus on finishing the {topPendingTasks?.[0]?.title || 'pending tasks'} today." </p>
                <div className="flex -space-x-2">
                    {/* Placeholder for team avatars if available */}
                    <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-black" />
                    <div className="w-6 h-6 rounded-full bg-primary/50 border-2 border-black" />
                </div>
            </div>
        </div>
    );
};

export default DailyBrief;
