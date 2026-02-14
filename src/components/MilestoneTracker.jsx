import React from 'react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

const MilestoneTracker = ({ milestones, onToggleStatus, onAddMilestone }) => {
    const [isAdding, setIsAdding] = React.useState(false);
    const [newMilestone, setNewMilestone] = React.useState({ title: '', description: '', dueDate: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddMilestone(newMilestone);
        setNewMilestone({ title: '', description: '', dueDate: '' });
        setIsAdding(false);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <Calendar size={20} className="text-primary" />
                    Milestones
                </h3>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="text-xs bg-primary/20 text-primary hover:bg-primary/30 px-3 py-1 rounded-full font-bold transition-all uppercase tracking-wider"
                >
                    {isAdding ? 'Cancel' : 'Add New'}
                </button>
            </div>

            {isAdding && (
                <form onSubmit={handleSubmit} className="glass-card p-4 border border-primary/30 bg-primary/5 animate-scale-in space-y-3">
                    <input
                        type="text"
                        placeholder="Milestone Title"
                        className="w-full bg-black/20 border border-white/10 rounded-lg p-2 text-sm focus:border-primary outline-none"
                        value={newMilestone.title}
                        onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                        required
                    />
                    <textarea
                        placeholder="Description"
                        className="w-full bg-black/20 border border-white/10 rounded-lg p-2 text-sm focus:border-primary outline-none h-20"
                        value={newMilestone.description}
                        onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                    />
                    <input
                        type="date"
                        className="w-full bg-black/20 border border-white/10 rounded-lg p-2 text-sm focus:border-primary outline-none"
                        value={newMilestone.dueDate}
                        onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                        required
                    />
                    <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2 rounded-lg transition-all text-sm">
                        Create Milestone
                    </button>
                </form>
            )}

            {milestones.length === 0 && !isAdding ? (
                <div className="text-center py-8 text-gray-500">No milestones defined yet.</div>
            ) : (
                <div className="grid gap-3">
                    {milestones.map(m => (
                        <div key={m._id} className={`glass-card p-4 border transition-all ${m.status === 'completed' ? 'border-green-500/30 bg-green-500/5' : 'border-white/5'}`}>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <h4 className={`font-bold ${m.status === 'completed' ? 'text-gray-400 line-through' : ''}`}>
                                        {m.title}
                                    </h4>
                                    <p className="text-sm text-gray-400 mt-1">{m.description}</p>
                                    <div className="flex items-center gap-3 mt-3">
                                        <div className="flex items-center gap-1 text-xs text-gray-500">
                                            <Clock size={12} />
                                            Due: {new Date(m.dueDate).toLocaleDateString()}
                                        </div>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${m.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {m.status}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onToggleStatus(m._id, m.status)}
                                    className={`p-2 rounded-lg transition-all ${m.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                        }`}
                                >
                                    <CheckCircle size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MilestoneTracker;
