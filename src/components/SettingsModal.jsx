import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Save, Github, Key, Loader2, CheckCircle, Sparkles, Shield, Cpu, Zap, Info } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE;

const SettingsModal = ({ onClose }) => {
    const [githubToken, setGithubToken] = useState('');
    const [groqApiKey, setGroqApiKey] = useState('');
    const [geminiApiKey, setGeminiApiKey] = useState('');
    const [aiProvider, setAiProvider] = useState('gemini');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await axios.get(`${API_BASE}/auth/settings`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setGithubToken(response.data.githubToken || '');
            setGroqApiKey(response.data.groqApiKey || '');
            setGeminiApiKey(response.data.geminiApiKey || '');
            setAiProvider(response.data.aiProvider || 'gemini');
        } catch (error) {
            console.error('Failed to fetch settings');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.post(`${API_BASE}/auth/update-settings`, {
                githubToken,
                groqApiKey,
                geminiApiKey,
                aiProvider
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
            }, 1500);
        } catch (error) {
            console.error('Failed to update settings');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="relative glass-card max-w-lg w-full overflow-hidden border-primary/20 shadow-2xl animate-scale-in">
                {/* Decorative Background Glows */}
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />

                <div className="relative p-8">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
                                <Shield className="text-primary" size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                    Global Settings
                                </h2>
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-tighter">Personalize your AI Workspace</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/10 rounded-xl transition-all border border-transparent hover:border-white/10"
                        >
                            <X size={20} className="text-gray-400" />
                        </button>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <div className="relative">
                                <Loader2 className="animate-spin text-primary" size={48} />
                                <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse" />
                            </div>
                            <p className="text-gray-400 font-medium animate-pulse">Syncing preferences...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSave} className="space-y-8">
                            {/* API Tokens Section */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <Key size={14} className="text-primary" />
                                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Authentication Tokens</span>
                                </div>

                                <div className="grid gap-6">
                                    {/* GitHub Token */}
                                    <div className="group space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                <Github size={12} />
                                                GitHub Access Token
                                            </label>
                                            {githubToken && <span className="text-[10px] text-green-500 font-bold flex items-center gap-1"><CheckCircle size={10} /> Configured</span>}
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-700"
                                                placeholder="ghp_xxxxxxxxxxxx"
                                                value={githubToken}
                                                onChange={(e) => setGithubToken(e.target.value)}
                                            />
                                            <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-primary transition-colors" size={18} />
                                        </div>
                                    </div>

                                    {/* Groq Key */}
                                    <div className="group space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                <Zap size={12} />
                                                Groq API Key
                                            </label>
                                            {groqApiKey && <span className="text-[10px] text-green-500 font-bold flex items-center gap-1"><CheckCircle size={10} /> Configured</span>}
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-700"
                                                placeholder="gsk_xxxxxxxxxxxx"
                                                value={groqApiKey}
                                                onChange={(e) => setGroqApiKey(e.target.value)}
                                            />
                                            <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-primary transition-colors" size={18} />
                                        </div>
                                    </div>

                                    {/* Gemini Key */}
                                    <div className="group space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                <Sparkles size={12} />
                                                Gemini API Key
                                            </label>
                                            {geminiApiKey && <span className="text-[10px] text-green-500 font-bold flex items-center gap-1"><CheckCircle size={10} /> Configured</span>}
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-2xl outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all placeholder:text-gray-700"
                                                placeholder="AIzaSyXXXXXXXXXXXXXXXX"
                                                value={geminiApiKey}
                                                onChange={(e) => setGeminiApiKey(e.target.value)}
                                            />
                                            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-primary transition-colors" size={18} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* AI Provider Section */}
                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2 mb-2">
                                    <Cpu size={14} className="text-primary" />
                                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Intelligence Core</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setAiProvider('gemini')}
                                        className={`group relative p-4 rounded-2xl border transition-all duration-300 ${aiProvider === 'gemini'
                                            ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <Sparkles className={`transition-transform duration-500 ${aiProvider === 'gemini' ? 'scale-110 text-primary' : 'text-gray-500'}`} size={24} />
                                            <span className={`font-black text-sm transition-colors ${aiProvider === 'gemini' ? 'text-white' : 'text-gray-400'}`}>Gemini Pro</span>
                                            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-tighter">Advanced Reasoning</span>
                                        </div>
                                        {aiProvider === 'gemini' && <div className="absolute inset-0 bg-primary/5 blur-xl -z-10" />}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setAiProvider('groq')}
                                        className={`group relative p-4 rounded-2xl border transition-all duration-300 ${aiProvider === 'groq'
                                            ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <Zap className={`transition-transform duration-500 ${aiProvider === 'groq' ? 'scale-110 text-primary' : 'text-gray-500'}`} size={24} />
                                            <span className={`font-black text-sm transition-colors ${aiProvider === 'groq' ? 'text-white' : 'text-gray-400'}`}>Groq Llama</span>
                                            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-tighter">Instant Response</span>
                                        </div>
                                        {aiProvider === 'groq' && <div className="absolute inset-0 bg-primary/5 blur-xl -z-10" />}
                                    </button>
                                </div>
                            </div>

                            {/* Help Box */}
                            <div className="flex items-start gap-3 p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                                <Info className="text-blue-400 shrink-0" size={16} />
                                <p className="text-[10px] text-blue-200/60 leading-relaxed font-medium">
                                    Settings are encrypted and stored securely. Personal tokens take precedence over system defaults for all repository and AI operations.
                                </p>
                            </div>

                            {/* Action Button */}
                            <button
                                type="submit"
                                disabled={saving || success}
                                className={`group relative w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-500 ${success
                                    ? 'bg-green-600 shadow-xl shadow-green-500/20'
                                    : 'bg-primary hover:bg-primary-dark shadow-xl shadow-primary/20 hover:-translate-y-1'
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-3">
                                    {saving ? <Loader2 className="animate-spin" size={20} /> : success ? <CheckCircle className="animate-bounce" size={20} /> : <Save size={20} />}
                                    <span>{saving ? 'Syncing Layers...' : success ? 'Preferences Applied!' : 'Save & Initialize'}</span>
                                </div>
                                {!saving && !success && (
                                    <div className="absolute inset-x-0 -bottom-1 h-1 bg-white/20 blur-[2px] rounded-full mx-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
