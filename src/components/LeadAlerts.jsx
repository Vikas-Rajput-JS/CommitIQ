import React from 'react';
import { AlertCircle, Zap, Timer, TrendingUp } from 'lucide-react';

const LeadAlerts = ({ velocity }) => {
    const { completionRate, bottlenecks } = velocity || { completionRate: 0, bottlenecks: [] };

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
                <TrendingUp size={20} className="text-red-500" />
                Velocity & Bottlenecks
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                {/* completionRate Card */}
                <div className="glass-card p-4 border border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-gray-500 uppercase">Completion Rate</span>
                        <Zap size={14} className="text-yellow-500" />
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold">{Math.round(completionRate)}%</span>
                        <span className="text-xs text-green-500 mb-1">Total Tasks</span>
                    </div>
                    <div className="mt-3 w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${completionRate}%` }} />
                    </div>
                </div>

                {/* Bottleneck Alerts */}
                <div className="space-y-3">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Critical Alerts</p>
                    {bottlenecks.length === 0 ? (
                        <div className="glass-card p-4 border border-green-500/20 bg-green-500/5 text-center">
                            <p className="text-xs text-green-500 font-medium">No bottlenecks detected. Flow is healthy!</p>
                        </div>
                    ) : (
                        bottlenecks.map(b => (
                            <div key={b.id} className="glass-card p-4 border border-red-500/30 bg-red-500/5 flex items-start gap-3 animate-pulse">
                                <AlertCircle size={18} className="text-red-500 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-white">{b.title}</h4>
                                    <p className="text-[10px] text-red-500/80 font-bold uppercase mt-1">Stagnant for {b.ageInDays} days</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeadAlerts;
