import React from 'react';
import { Users, MessageCircle, Hash, ArrowRight } from 'lucide-react';

const StudentGroups = () => {
  const groups = [
    {
      id: 1,
      name: "Geography Optional 2024",
      members: 1240,
      active: 45,
      description: "Discussion forum for Geography optional students targeting CSE 2024.",
      tags: ["Geography", "Optional", "Maps"]
    },
    {
      id: 2,
      name: "Daily Answer Writing",
      members: 8500,
      active: 120,
      description: "Peer review group for daily mains answer writing practice.",
      tags: ["Mains", "Practice", "Review"]
    },
    {
      id: 3,
      name: "The Hindu Editorial Analysis",
      members: 3400,
      active: 89,
      description: "Daily breakdown and discussion of The Hindu editorials.",
      tags: ["Current Affairs", "Newspaper"]
    },
    {
      id: 4,
      name: "PSIR Scholars",
      members: 900,
      active: 23,
      description: "Political Science and International Relations dedicated study circle.",
      tags: ["PSIR", "Optional"]
    },
    {
      id: 5,
      name: "Interview Guidance 2023",
      members: 150,
      active: 10,
      description: "Exclusive group for candidates selected for the Personality Test.",
      tags: ["Interview", "Mock"]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-2xl font-bold text-slate-900">Study Groups</h2>
        <p className="text-slate-500">Join communities of like-minded aspirants</p>
      </div>

      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-200">
              <Hash size={32} />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="font-bold text-lg text-slate-900">{group.name}</h3>
                {group.active > 50 && (
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-full tracking-wide">
                    High Activity
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-sm mb-3">{group.description}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Users size={14} />
                  <span>{group.members.toLocaleString()} Members</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle size={14} />
                  <span>{group.active} Online</span>
                </div>
              </div>
            </div>

            <div className="w-full sm:w-auto flex flex-col gap-2 items-end">
              <button className="w-full sm:w-auto bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                Join Group <ArrowRight size={16} />
              </button>
              <div className="flex gap-2">
                 {group.tags.map(tag => (
                   <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{tag}</span>
                 ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentGroups;