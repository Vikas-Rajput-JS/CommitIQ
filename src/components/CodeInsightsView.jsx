import React, { useState } from 'react';
import axios from 'axios';
import { Sparkles, MessageSquare, ShieldAlert, Zap, Loader2, ChevronRight, FileCode } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_BASE = import.meta.env.VITE_API_BASE;

const CodeInsightsView = ({ projectId, prs }) => {
    const [selectedPR, setSelectedPR] = useState(null);
    const [summary, setSummary] = useState('');
    const [review, setReview] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSummarize = async (prNumber) => {
        setLoading(true);
        setSummary('');
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/prs/${prNumber}/summarize`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setSummary(response.data.summary);
        } catch (err) {
            console.error('Failed to summarize PR');
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (prNumber) => {
        setLoading(true);
        setReview('');
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/code-review`,
                { prNumber },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            setReview(response.data.review);
        } catch (err) {
            console.error('Failed to review PR');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Sparkles size={22} className="text-primary" />
                AI Code Insights & PR Reviewer
            </h3>

            {!prs || prs.length === 0 ? (
                <div className="glass-card p-8 text-center text-gray-500 border-dashed">
                    No open Pull Requests found for this repository.
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Active Pull Requests</p>
                        {prs.map(pr => (
                            <div
                                key={pr.id}
                                className={`glass-card p-4 border transition-all cursor-pointer hover:border-primary/50 ${selectedPR?.id === pr.id ? 'border-primary bg-primary/5' : 'border-white/5'}`}
                                onClick={() => {
                                    setSelectedPR(pr);
                                    setSummary('');
                                    setReview('');
                                }}
                            >
                                <div className="flex justify-between items-start gap-3">
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors">#{pr.number} {pr.title}</h4>
                                        <p className="text-xs text-gray-500 mt-1">by {pr.user} &bull; {new Date(pr.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <ChevronRight size={16} className="text-gray-600" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-6">
                        {selectedPR ? (
                            <div className="glass-card p-6 border-primary/20 bg-primary/5 min-h-[400px] flex flex-col">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="font-bold text-lg">PR #{selectedPR.number} Insights</h4>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSummarize(selectedPR.number)}
                                            disabled={loading}
                                            className="flex items-center gap-1 text-xs bg-primary/20 text-primary hover:bg-primary/30 px-3 py-1.5 rounded-lg font-bold transition-all"
                                        >
                                            <Zap size={14} /> Summarize
                                        </button>
                                        <button
                                            onClick={() => handleReview(selectedPR.number)}
                                            disabled={loading}
                                            className="flex items-center gap-1 text-xs bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 px-3 py-1.5 rounded-lg font-bold transition-all"
                                        >
                                            <ShieldAlert size={14} /> Review Code
                                        </button>
                                    </div>
                                </div>

                                {loading ? (
                                    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
                                        <Loader2 size={32} className="text-primary animate-spin" />
                                        <p className="text-sm text-gray-400">AI is analyzing the changes...</p>
                                    </div>
                                ) : (
                                    <div className="space-y-6 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                                        {summary && (
                                            <div className="animate-slide-up">
                                                <div className="flex items-center gap-2 mb-3 text-primary">
                                                    <MessageSquare size={18} />
                                                    <span className="font-bold text-sm uppercase">AI Summary (TL;DR)</span>
                                                </div>
                                                <div className="prose prose-invert prose-sm max-w-none">
                                                    <ReactMarkdown>{summary}</ReactMarkdown>
                                                </div>
                                            </div>
                                        )}

                                        {review && (
                                            <div className="animate-slide-up border-t border-white/5 pt-6">
                                                <div className="flex items-center gap-2 mb-3 text-purple-400">
                                                    <FileCode size={18} />
                                                    <span className="font-bold text-sm uppercase">AI Code Review</span>
                                                </div>
                                                <div className="prose prose-invert prose-sm max-w-none">
                                                    <ReactMarkdown>{review}</ReactMarkdown>
                                                </div>
                                            </div>
                                        )}

                                        {!summary && !review && (
                                            <div className="flex-1 flex flex-col items-center justify-center text-center py-20 opacity-30">
                                                <Sparkles size={48} className="mb-4" />
                                                <p className="text-sm">Click a button above to generate insights for this Pull Request.</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="glass-card p-10 text-center text-gray-500 flex flex-col items-center justify-center min-h-[400px]">
                                <MessageSquare size={48} className="mb-4 opacity-20" />
                                <p>Select a Pull Request to see AI-powered summaries and code reviews.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeInsightsView;
