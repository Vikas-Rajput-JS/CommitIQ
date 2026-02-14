import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Loader2, Sparkles, X, Download, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_BASE = import.meta.env.VITE_API_BASE;

const ReleaseNotesModal = ({ projectId, onClose }) => {
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const generateNotes = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/release-notes`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNotes(response.data.notes);
        } catch (err) {
            console.error('Failed to generate release notes');
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(notes);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="glass-card w-full max-w-3xl border-primary/30 max-h-[90vh] flex flex-col overflow-hidden animate-scale-in shadow-2xl">
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-primary/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/20 text-primary">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Automated Release Notes</h3>
                            <p className="text-xs text-gray-400">AI-powered changelog generation</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={20} className="text-gray-400" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 size={48} className="text-primary animate-spin" />
                            <p className="text-gray-400 font-medium">Drafting professional release notes...</p>
                        </div>
                    ) : notes ? (
                        <div className="prose prose-invert max-w-none animate-slide-up">
                            <ReactMarkdown>{notes}</ReactMarkdown>
                        </div>
                    ) : (
                        <div className="text-center py-20 flex flex-col items-center gap-6">
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 opacity-20">
                                <FileText size={80} />
                            </div>
                            <p className="text-gray-500 max-w-sm">No release notes drafted yet. Click the button below to analyze your completed tasks and generate a changelog.</p>
                            <button
                                onClick={generateNotes}
                                className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
                            >
                                <Sparkles size={20} />
                                Generate Now
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {notes && (
                    <div className="p-6 border-t border-white/5 flex gap-4 bg-black/40">
                        <button
                            onClick={handleCopy}
                            className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2"
                        >
                            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                            {copied ? 'Copied!' : 'Copy to Clipboard'}
                        </button>
                        <button
                            className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-all border border-primary flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                        >
                            <Download size={18} />
                            Download PDF
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReleaseNotesModal;
