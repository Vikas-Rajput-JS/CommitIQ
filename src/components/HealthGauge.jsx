import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, Info } from 'lucide-react';

const HealthGauge = ({ health }) => {
    if (!health) return null;

    const { score, status, justification, recommendation } = health;

    const getColor = (s) => {
        if (s >= 80) return 'text-green-500';
        if (s >= 50) return 'text-yellow-500';
        return 'text-red-500';
    };

    const getBgColor = (s) => {
        if (s >= 80) return 'bg-green-500/10 border-green-500/20';
        if (s >= 50) return 'bg-yellow-500/10 border-yellow-500/20';
        return 'bg-red-500/10 border-red-500/20';
    };

    const getIcon = (st) => {
        if (st === 'Healthy') return <ShieldCheck size={24} className="text-green-500" />;
        if (st === 'At Risk') return <ShieldAlert size={24} className="text-yellow-500" />;
        return <ShieldX size={24} className="text-red-500" />;
    };

    return (
        <div className={`glass-card p-6 border transition-all duration-500 ${getBgColor(score)}`}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    {getIcon(status)}
                    <div>
                        <h3 className="text-lg font-bold">Project Health</h3>
                        <p className={`text-xs font-bold uppercase tracking-widest ${getColor(score)}`}>{status}</p>
                    </div>
                </div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="32" cy="32" r="28"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="text-white/5"
                        />
                        <circle
                            cx="32" cy="32" r="28"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeDasharray={176}
                            strokeDashoffset={176 - (176 * score) / 100}
                            className={`${getColor(score)} transition-all duration-1000 ease-out`}
                        />
                    </svg>
                    <span className="absolute text-sm font-bold">{score}%</span>
                </div>
            </div>

            <div className="space-y-4">
                <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <p className="text-sm text-gray-300 leading-relaxed italic">"{justification}"</p>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                    <Info size={16} className="text-primary mt-0.5 shrink-0" />
                    <p className="text-xs text-gray-400"><span className="font-bold text-primary uppercase mr-1">Tactic:</span> {recommendation}</p>
                </div>
            </div>
        </div>
    );
};

export default HealthGauge;
