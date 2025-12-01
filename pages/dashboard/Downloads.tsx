
import React from 'react';
import { FileText, Video, Download, Trash2, PlayCircle } from 'lucide-react';

const StudentDownloads = () => {
  const downloads = [
    {
      id: 1,
      title: "Indian Polity - Fundamental Rights Lecture",
      type: "video",
      size: "450 MB",
      date: "Downloaded 2 days ago",
      duration: "1h 20m"
    },
    {
      id: 2,
      title: "Modern History Comprehensive Notes (PDF)",
      type: "pdf",
      size: "12 MB",
      date: "Downloaded yesterday",
      pages: "145 pages"
    },
    {
      id: 3,
      title: "Economy Budget Analysis 2024",
      type: "video",
      size: "280 MB",
      date: "Downloaded 1 week ago",
      duration: "45m"
    },
    {
      id: 4,
      title: "Daily Current Affairs - August Magazine",
      type: "pdf",
      size: "8 MB",
      date: "Downloaded 3 days ago",
      pages: "60 pages"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Offline Downloads</h2>
        <p className="text-slate-500 dark:text-slate-400">Access your saved content without internet</p>
      </div>

      <div className="space-y-4">
        {downloads.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              item.type === 'video' 
                ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' 
                : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
            }`}>
              {item.type === 'video' ? <Video size={24} /> : <FileText size={24} />}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-white truncate">{item.title}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>{item.size}</span>
                <span>•</span>
                <span>{item.date}</span>
                {item.type === 'video' && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1"><PlayCircle size={10} /> {item.duration}</span>
                  </>
                )}
                {item.type === 'pdf' && (
                  <>
                    <span>•</span>
                    <span>{item.pages}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
               <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
               </button>
               {item.type === 'video' ? (
                 <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2">
                    <PlayCircle size={16} /> Play
                 </button>
               ) : (
                 <button className="px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg flex items-center gap-2">
                    <FileText size={16} /> Open
                 </button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDownloads;
