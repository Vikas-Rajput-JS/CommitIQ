import React, { useState, useEffect } from 'react';
import { UserPlus, UserMinus, Search, Loader2, X, Shield, Users } from 'lucide-react';
import axios from 'axios';

const CollaboratorSettings = ({ project, onUpdateCollaborators, onClose, API_BASE }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        if (searchTerm.length < 2) {
            setSearchResults([]);
            return;
        }

        const delay = setTimeout(async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${API_BASE}/projects/users/search?q=${searchTerm}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setSearchResults(response.data);
            } catch (err) {
                console.error('Failed to search users', err);
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(delay);
    }, [searchTerm, API_BASE]);

    const handleAddCollaborator = async (username) => {
        setActionLoading(username);
        try {
            const response = await axios.post(`${API_BASE}/projects/${project._id}/collaborators`,
                { username },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            onUpdateCollaborators(response.data.collaborators);
            setSearchTerm('');
        } catch (err) {
            console.error('Failed to add collaborator', err);
        } finally {
            setActionLoading(null);
        }
    };

    const handleRemoveCollaborator = async (userId) => {
        setActionLoading(userId);
        try {
            const response = await axios.delete(`${API_BASE}/projects/${project._id}/collaborators/${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            onUpdateCollaborators(response.data.collaborators);
        } catch (err) {
            console.error('Failed to remove collaborator', err);
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[2000] p-4">
            <div className="glass-card w-full max-w-md p-6 relative animate-scale-up">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                    <X size={20} />
                </button>

                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Users size={24} className="text-primary" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black uppercase tracking-tighter">Team Management</h2>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Collaborators for {project.name}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Add Section */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Invite Collaborator</label>
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:border-primary/50 outline-none transition-all focus:bg-white/10"
                                placeholder="Search by username..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {loading && <Loader2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-primary" />}
                        </div>

                        {searchResults.length > 0 && (
                            <div className="absolute w-full mt-2 bg-[#0a0a0c] border border-white/10 rounded-xl overflow-hidden z-[2001] shadow-2xl">
                                {searchResults.map(user => (
                                    <button
                                        key={user._id}
                                        onClick={() => handleAddCollaborator(user.username)}
                                        className="w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors text-sm border-b border-white/5 last:border-0"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                {user.username[0].toUpperCase()}
                                            </div>
                                            <span className="font-bold">{user.username}</span>
                                        </div>
                                        {actionLoading === user.username ? <Loader2 size={14} className="animate-spin" /> : <UserPlus size={14} className="text-primary" />}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Team List */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Current Team Members</label>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                            {/* Owner */}
                            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-primary/20">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/30">
                                        {project.userId?.username?.[0].toUpperCase() || 'O'}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white uppercase tracking-tight">{project.userId?.username || 'Owner'}</p>
                                        <p className="text-[10px] text-primary font-black uppercase tracking-widest">Project Lead</p>
                                    </div>
                                </div>
                                <Shield size={14} className="text-primary" />
                            </div>

                            {/* Collaborators */}
                            {project.collaborators?.map(user => (
                                <div key={user._id} className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/5 group hover:border-white/10 transition-all">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 font-bold border border-white/10">
                                            {user.username[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white uppercase tracking-tight">{user.username}</p>
                                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Collaborator</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveCollaborator(user._id)}
                                        className="text-red-500/30 hover:text-red-500 p-2 transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        {actionLoading === user._id ? <Loader2 size={14} className="animate-spin" /> : <UserMinus size={14} />}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollaboratorSettings;
