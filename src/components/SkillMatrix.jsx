import React from 'react';
import { User, Code, FileText, Layout, Award } from 'lucide-react';

const SkillMatrix = ({ contributors }) => {
    if (!contributors || contributors.length === 0) return null;

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
                <Award size={20} className="text-yellow-500" />
                Skill Matrix & Expertise
            </h3>

            <div className="grid gap-4">
                {contributors.map((c, idx) => (
                    <div key={idx} className="glass-card p-4 border border-white/5 hover:border-yellow-500/30 transition-all group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <img src={c.avatar} alt={c.login} className="w-10 h-10 rounded-xl border border-white/10" />
                                <div>
                                    <h4 className="font-bold text-sm text-white group-hover:text-yellow-500 transition-colors">{c.login}</h4>
                                    <p className="text-xs text-gray-500">{c.contributions} contributions</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {c.areas?.map(area => (
                                    <span key={area} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/5 uppercase font-bold tracking-wider">
                                        {area}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Contribution Bar */}
                        <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-yellow-500/50 group-hover:bg-yellow-500 transition-all duration-1000"
                                style={{ width: `${Math.min((c.contributions / contributors[0].contributions) * 100, 100)}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillMatrix;
