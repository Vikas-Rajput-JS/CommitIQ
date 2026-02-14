import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Loader2, Send, X, Download, Eye, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_BASE = import.meta.env.VITE_API_BASE;

const ClientReportModal = ({ projectId, onClose }) => {
    const [report, setReport] = useState('');
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const generateReport = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${API_BASE}/projects/${projectId}/client-status`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setReport(response.data.report);
        } catch (err) {
            console.error('Failed to generate client report');
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async () => {
        setSending(true);
        // Simulate sending
        await new Promise(r => setTimeout(r, 1500));
        setSending(false);
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="glass-card w-full max-w-4xl border-blue-500/30 max-h-[90vh] flex flex-col overflow-hidden animate-scale-in shadow-2xl">
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-blue-500/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                            <FileText size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Client Status Report</h3>
                            <p className="text-xs text-gray-400">Strategic project update for stakeholders</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={20} className="text-gray-400" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-black/20">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 size={48} className="text-blue-500 animate-spin" />
                            <p className="text-gray-400 font-medium tracking-wide">Synthesizing project data...</p>
                        </div>
                    ) : report ? (
                        <div className="prose prose-invert max-w-none animate-slide-up bg-white/5 p-8 rounded-2xl border border-white/5 shadow-inner">
                            <ReactMarkdown>{report}</ReactMarkdown>
                        </div>
                    ) : (
                        <div className="text-center py-20 flex flex-col items-center gap-6">
                            <div className="p-8 rounded-full bg-blue-500/5 border border-blue-500/10 text-blue-500/40">
                                <Eye size={64} />
                            </div>
                            <div className="max-w-md">
                                <h4 className="text-lg font-bold text-white mb-2">Stakeholder-Ready Reports</h4>
                                <p className="text-sm text-gray-500">Generate a high-level summary that translates technical progress into business value. Perfect for board meetings or client updates.</p>
                            </div>
                            <button
                                onClick={generateReport}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-2xl transition-all flex items-center gap-3 shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95"
                            >
                                <FileText size={20} />
                                Generate Status Report
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {report && (
                    <div className="p-6 border-t border-white/5 flex gap-4 bg-black/40">
                        <button
                            className="bg-white/5 hover:bg-white/10 text-white font-bold px-6 py-3 rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2"
                        >
                            <Download size={18} />
                            Export PDF
                        </button>
                        <button
                            onClick={handleSend}
                            disabled={sending}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all border border-blue-500 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98]"
                        >
                            {sending ? <Loader2 size={18} className="animate-spin" /> : sent ? <Check size={18} /> : <Send size={18} />}
                            {sending ? 'Sending...' : sent ? 'Sent to Stakeholders!' : 'Email to Stakeholders'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientReportModal;
