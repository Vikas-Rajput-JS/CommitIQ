import React from 'react';
import { AlertTriangle, TrendingDown, Target, Zap } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const RiskHotspots = ({ risks }) => {
    if (!risks) return (
        <div className="glass-card p-8 text-center text-gray-500 opacity-50 border-dashed">
            <TrendingDown size={32} className="mx-auto mb-4" />
            <p className="text-sm">Risk analysis data not available.</p>
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-lg font-bold flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-500" />
                Strategic Risk Prediction
            </h3>

            <div className="glass-card p-6 border-red-500/20 bg-red-500/5">
                <div className="prose prose-invert prose-sm max-w-none prose-headings:text-red-400 prose-strong:text-white">
                    <ReactMarkdown>{risks}</ReactMarkdown>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Risk Level</p>
                    <p className="text-sm font-bold text-red-400">Moderate High</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Confidence</p>
                    <p className="text-sm font-bold text-primary">84%</p>
                </div>
            </div>
        </div>
    );
};

export default RiskHotspots;
