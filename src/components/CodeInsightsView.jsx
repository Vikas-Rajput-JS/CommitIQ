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
        <div className="glass-card p-8 border-white/5 animate-fade-in relative overflow-hidden h-full">
            {/* Background glowing effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[100px] rounded-full" />

            <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-white relative z-10">
                <Sparkles size={22} className="text-primary" />
                AI Code Insights & PR Reviewer
            </h3>

            {!prs || prs.length === 0 ? (
                <div className="p-10 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl relative z-10">
                    No open Pull Requests found for this repository.
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 relative z-10 h-[600px]">
                    <div className="xl:col-span-2 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Active Pull Requests</p>
                        <div className="space-y-3">
                            {prs.map(pr => (
                                <div
                                    key={pr.id}
                                    className={`p-4 rounded-xl border transition-all cursor-pointer hover:bg-white/5 ${selectedPR?.id === pr.id ? 'border-primary bg-primary/10' : 'border-white/5 bg-black/20'}`}
                                    onClick={() => {
                                        setSelectedPR(pr);
                                        setSummary('');
                                        setReview('');
                                    }}
                                >
                                    <div className="flex justify-between items-start gap-3">
                                        <div className="flex-1">
                                            <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors line-clamp-2">#{pr.number} {pr.title}</h4>
                                            <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">by {pr.user} &bull; {new Date(pr.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <ChevronRight size={14} className={selectedPR?.id === pr.id ? 'text-primary' : 'text-gray-600'} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="xl:col-span-3 h-full">
                        {selectedPR ? (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col overflow-hidden">
                                <div className="flex items-center justify-between mb-6 shrink-0">
                                    <h4 className="font-bold text-lg truncate pr-4">PR #{selectedPR.number}</h4>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSummarize(selectedPR.number)}
                                            disabled={loading}
                                            className="whitespace-nowrap flex items-center gap-1 text-[10px] bg-primary/20 text-primary hover:bg-primary/30 px-3 py-1.5 rounded-lg font-bold transition-all uppercase tracking-widest"
                                        >
                                            <Zap size={14} /> Summarize
                                        </button>
                                        <button
                                            onClick={() => handleReview(selectedPR.number)}
                                            disabled={loading}
                                            className="whitespace-nowrap flex items-center gap-1 text-[10px] bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 px-3 py-1.5 rounded-lg font-bold transition-all uppercase tracking-widest"
                                        >
                                            <ShieldAlert size={14} /> Review
                                        </button>
                                    </div>
                                </div>

                                {loading ? (
                                    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
                                        <Loader2 size={32} className="text-primary animate-spin" />
                                        <p className="text-sm text-gray-400">AI is analyzing the changes...</p>
                                    </div>
                                ) : (
                                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                        {summary && (
                                            <div className="animate-slide-up mb-8">
                                                <div className="flex items-center gap-2 mb-3 text-primary">
                                                    <MessageSquare size={16} />
                                                    <span className="font-bold text-[10px] uppercase tracking-widest">AI Summary</span>
                                                </div>
                                                <div className="prose prose-invert prose-sm max-w-none prose-headings:text-sm prose-p:text-gray-300">
                                                    <ReactMarkdown>{summary}</ReactMarkdown>
                                                </div>
                                            </div>
                                        )}

                                        {review && (
                                            <div className="animate-slide-up border-t border-white/5 pt-6">
                                                <div className="flex items-center gap-2 mb-3 text-purple-400">
                                                    <FileCode size={16} />
                                                    <span className="font-bold text-[10px] uppercase tracking-widest">AI Code Review</span>
                                                </div>
                                                <div className="prose prose-invert prose-sm max-w-none prose-headings:text-sm prose-p:text-gray-300">
                                                    <ReactMarkdown>{review}</ReactMarkdown>
                                                </div>
                                            </div>
                                        )}

                                        {!summary && !review && (
                                            <div className="flex-1 flex flex-col items-center justify-center text-center py-20 opacity-30">
                                                <Sparkles size={48} className="mb-4 text-primary" />
                                                <p className="text-sm font-medium">Select a tool above to start the analysis.</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl p-10 text-center text-gray-500 flex flex-col items-center justify-center h-full">
                                <MessageSquare size={48} className="mb-4 opacity-20" />
                                <p className="text-sm">Select a Pull Request from the left to start the AI analysis.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CodeInsightsView;
