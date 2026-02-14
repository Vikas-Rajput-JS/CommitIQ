import React from 'react';
import { ExternalLink, Check, AlertTriangle, Github, MessageSquare, Cloud } from 'lucide-react';

const ThirdPartyIntegrations = ({ integrations, onAddIntegration }) => {
    const [isAdding, setIsAdding] = React.useState(false);
    const integrationIcons = {
        'github': <Github />,
        'github-actions': <Cloud />,
        'slack': <MessageSquare />,
        'default': <ExternalLink />
    };

    const availableTypes = ['slack', 'github-actions', 'jenkins', 'jira', 'trello'];

    const handleAdd = (type) => {
        onAddIntegration({ type, status: 'active' });
        setIsAdding(false);
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                <Cloud size={20} className="text-primary" />
                Integrations
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrations.map(integration => (
                    <div key={integration._id} className="glass-card p-4 border border-white/5 relative overflow-hidden group">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg bg-white/5 group-hover:bg-primary/20 transition-all ${integration.status === 'active' ? 'text-primary' : 'text-gray-500'
                                    }`}>
                                    {integrationIcons[integration.type] || integrationIcons.default}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-tight">{integration.type.replace('-', ' ')}</h4>
                                    <p className="text-xs text-gray-500">{integration.status === 'active' ? 'Operational' : 'Disconnected'}</p>
                                </div>
                            </div>
                            <div className={`p-1 rounded-full ${integration.status === 'active' ? 'text-green-500' : 'text-yellow-500'
                                }`}>
                                {integration.status === 'active' ? <Check size={16} /> : <AlertTriangle size={16} />}
                            </div>
                        </div>

                        {/* Subtle progress bar aesthetic */}
                        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
                            <div className={`h-full transition-all duration-500 ${integration.status === 'active' ? 'bg-primary w-full' : 'bg-yellow-500 w-1/2'
                                }`} />
                        </div>
                    </div>
                ))}

                {isAdding ? (
                    <div className="lg:col-span-2 glass-card p-4 border border-primary/30 bg-primary/5 animate-scale-in">
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-sm font-bold text-primary uppercase">Select Integration Type</p>
                            <button onClick={() => setIsAdding(false)} className="text-xs text-gray-500 hover:text-white">Cancel</button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {availableTypes.map(type => (
                                <button
                                    key={type}
                                    onClick={() => handleAdd(type)}
                                    className="px-4 py-2 bg-white/5 hover:bg-primary/20 border border-white/10 rounded-lg text-sm transition-all capitalize"
                                >
                                    {type.replace('-', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="glass-card p-4 border border-dashed border-white/10 hover:border-primary/50 flex items-center justify-center gap-2 text-gray-500 hover:text-primary transition-all"
                    >
                        <ExternalLink size={16} />
                        <span className="text-sm font-medium">Add New Integration</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default ThirdPartyIntegrations;
