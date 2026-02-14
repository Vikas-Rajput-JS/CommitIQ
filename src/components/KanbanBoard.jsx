import React, { useState } from 'react';
import { MoreVertical, AlertCircle, Clock, User, Tag, GripVertical } from 'lucide-react';

const KanbanBoard = ({ tasks, onUpdateTask, processingTask }) => {
    const [draggedTaskId, setDraggedTaskId] = useState(null);
    const [activeDropColumn, setActiveDropColumn] = useState(null);

    const columns = [
        { id: 'pending', title: 'Backlog', color: 'text-gray-400', bg: 'bg-gray-400/5' },
        { id: 'in-progress', title: 'Active', color: 'text-yellow-500', bg: 'bg-yellow-500/5' },
        { id: 'completed', title: 'Completed', color: 'text-green-500', bg: 'bg-green-500/5' }
    ];

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'high': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
            case 'medium': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
        }
    };

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'bug': return <AlertCircle size={12} className="text-red-400" />;
            case 'feature': return <Tag size={12} className="text-green-400" />;
            default: return <Tag size={12} className="text-gray-400" />;
        }
    };

    const handleDragStart = (e, taskId) => {
        setDraggedTaskId(taskId);
        e.dataTransfer.setData('taskId', taskId);
        e.dataTransfer.effectAllowed = 'move';
        // Add a slight delay to the visual change so the "ghost" image is taken correctly
        setTimeout(() => {
            const el = document.getElementById(`task-${taskId}`);
            if (el) el.style.opacity = '0.4';
        }, 0);
    };

    const handleDragEnd = (e, taskId) => {
        const el = document.getElementById(`task-${taskId}`);
        if (el) el.style.opacity = '1';
        setDraggedTaskId(null);
        setActiveDropColumn(null);
    };

    const handleDragOver = (e, columnId) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (activeDropColumn !== columnId) {
            setActiveDropColumn(columnId);
        }
    };

    const handleDrop = (e, columnId) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        setActiveDropColumn(null);

        // Only update if status actually changed
        const task = tasks.find(t => t._id === taskId);
        if (task && task.status !== columnId) {
            onUpdateTask(taskId, { status: columnId });
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full min-h-[600px]">
            {columns.map(column => (
                <div
                    key={column.id}
                    className={`flex flex-col h-full bg-black/20 rounded-2xl border transition-all duration-300 overflow-hidden ${activeDropColumn === column.id
                        ? 'border-primary/40 bg-primary/[0.03] scale-[1.01]'
                        : 'border-white/5'
                        }`}
                    onDragOver={(e) => handleDragOver(e, column.id)}
                    onDragLeave={() => setActiveDropColumn(null)}
                    onDrop={(e) => handleDrop(e, column.id)}
                >
                    <div className={`p-4 border-b border-white/5 flex justify-between items-center ${column.bg}`}>
                        <h3 className={`font-black uppercase tracking-widest text-xs flex items-center gap-2 ${column.color}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${column.color.replace('text', 'bg')}`} />
                            {column.title}
                        </h3>
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-full font-bold text-gray-500">
                            {tasks.filter(t => t.status === column.id).length}
                        </span>
                    </div>

                    <div className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar">
                        {tasks.filter(t => t.status === column.id).map(task => (
                            <div
                                id={`task-${task._id}`}
                                key={task._id}
                                draggable="true"
                                onDragStart={(e) => handleDragStart(e, task._id)}
                                onDragEnd={(e) => handleDragEnd(e, task._id)}
                                className={`glass-card p-4 border-white/5 hover:border-white/10 transition-all cursor-grab active:cursor-grabbing group relative overflow-hidden ${processingTask === task._id ? 'opacity-50 pointer-events-none' : ''
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-2">
                                        <GripVertical size={14} className="text-white/20 group-hover:text-primary transition-colors pr-1 cursor-grab" />
                                        <div className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${getPriorityColor(task.priority)}`}>
                                            {task.priority}
                                        </div>
                                    </div>
                                    <button className="text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical size={14} />
                                    </button>
                                </div>

                                <h4 className="text-sm font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                                    {task.title}
                                </h4>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {task.category && (
                                        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md text-[9px] font-bold text-gray-400 uppercase">
                                            {getCategoryIcon(task.category)}
                                            {task.category}
                                        </div>
                                    )}
                                    {task.deadline && (
                                        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md text-[9px] font-bold text-gray-400 uppercase">
                                            <Clock size={10} />
                                            {new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary border border-primary/20">
                                            {task.assignee ? task.assignee.substring(0, 2).toUpperCase() : <User size={12} />}
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                            {task.assignee || 'Unassigned'}
                                        </span>
                                    </div>
                                </div>

                                {processingTask === task._id && (
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                    </div>
                                )}
                            </div>
                        ))}

                        {tasks.filter(t => t.status === column.id).length === 0 && (
                            <div className="h-32 border-2 border-dashed border-white/5 rounded-2xl flex items-center justify-center text-gray-600">
                                <span className="text-[10px] font-black uppercase tracking-widest">Drop here</span>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default KanbanBoard;
