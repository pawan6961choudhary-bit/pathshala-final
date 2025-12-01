
import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  ArrowLeft, MessageCircle, Bell, MoreVertical, 
  Calendar, Star, Video, PlayCircle, BookOpen
} from 'lucide-react';
import { useAuthStore } from '../../store';

const StudentClasses = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { videos, liveClasses } = useAuthStore();
  const [activeTab, setActiveTab] = useState('Description');

  const currentBatchName = location.state?.batchName || 'BUNIYAD NCERT (Hindi)';
  
  // Filter content for this batch
  const batchVideos = videos.filter(v => v.batch === currentBatchName);
  const batchLive = liveClasses.filter(c => c.batch === currentBatchName);

  const tabs = ['Description', 'Classes', 'Resources', 'Tests'];

  // Static info for description (mixed with dynamic logic for actual content)
  const features = [
        { icon: Calendar, text: "Course Duration: Flexible", color: "text-slate-500", bg: "bg-slate-100" },
        { icon: Star, text: "Admin Managed Content", color: "text-yellow-500", bg: "bg-yellow-50", fill: true },
        { icon: Video, text: "Live & Recorded Classes", color: "text-red-500", bg: "bg-red-50" },
        { icon: BookOpen, text: "Comprehensive Subjects", color: "text-indigo-500", bg: "bg-indigo-50" },
  ];

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 min-h-[80vh] pb-10 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-20 rounded-t-2xl">
         <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 p-1 rounded-full"><ArrowLeft size={24} /></button>
            <h1 className="font-bold text-lg text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-md">{currentBatchName}</h1>
         </div>
         <div className="flex items-center gap-4">
            <MessageCircle size={22} className="text-slate-600 dark:text-slate-300 cursor-pointer" />
            <Bell size={22} className="text-slate-600 dark:text-slate-300 cursor-pointer" />
            <MoreVertical size={22} className="text-slate-600 dark:text-slate-300 cursor-pointer" />
         </div>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-[60px] z-10">
         {tabs.map(tab => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-4 text-sm font-bold relative transition-colors ${activeTab === tab ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}
            >
               {tab}
               {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full mx-4"></div>}
            </button>
         ))}
      </div>

      <div className="p-4 sm:p-6">
         {activeTab === 'Description' && (
            <div className="space-y-10">
               <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">Batch Overview</h3>
                  <div className="space-y-6">
                     {features.map((feat: any, idx: number) => (
                        <div key={idx} className="flex gap-4 items-start">
                           <div className={`w-10 h-10 rounded-full ${feat.bg} flex items-center justify-center flex-shrink-0 mt-1`}>
                              <feat.icon size={20} className={feat.color} fill={feat.fill ? "currentColor" : "none"} />
                           </div>
                           <p className="text-sm font-medium text-slate-700 dark:text-slate-300 pt-1">{feat.text}</p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         )}

         {/* Classes Tab - Shows Dynamic Videos and Live Sessions */}
         {(activeTab === 'Classes' || activeTab === 'Subjects') && (
             <div className="space-y-6">
                {/* Live Classes */}
                {batchLive.length > 0 && (
                    <div className="mb-6">
                        <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2"><div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div> Live Now / Scheduled</h3>
                        {batchLive.map(session => (
                            <a key={session.id} href={session.link} target="_blank" rel="noreferrer" className="block bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800 p-4 rounded-xl mb-3">
                                <h4 className="font-bold text-slate-900 dark:text-white">{session.title}</h4>
                                <p className="text-xs text-red-500 mt-1 uppercase font-bold">Join via {session.platform}</p>
                            </a>
                        ))}
                    </div>
                )}

                {/* Recorded Videos */}
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Available Classes</h3>
                {batchVideos.length === 0 ? (
                    <p className="text-slate-400 text-center py-10">No classes uploaded yet.</p>
                ) : (
                    <div className="grid gap-4">
                        {batchVideos.map(video => (
                            <Link to={`/dashboard/batch/${video.id}`} key={video.id} className="flex gap-4 p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:shadow-md transition-all">
                                <div className="w-32 h-20 bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden relative flex-shrink-0">
                                    <img 
                                        src={video.type === 'youtube' ? `https://img.youtube.com/vi/${video.url}/0.jpg` : `https://ui-avatars.com/api/?name=${video.subject}&background=0D8ABC&color=fff`} 
                                        className="w-full h-full object-cover"
                                        alt="Thumbnail"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                        <PlayCircle className="text-white drop-shadow-md" size={24} />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">{video.title}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{video.subject}</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="text-[10px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-800 uppercase font-bold">
                                            {video.type}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
             </div>
         )}
      </div>
    </div>
  );
};

export default StudentClasses;
