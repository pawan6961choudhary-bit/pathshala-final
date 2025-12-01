
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Book, 
  FileText, 
  HelpCircle, 
  Award, 
  ChevronRight, 
  PlayCircle, 
  Clock, 
  Layout, 
  Download, 
  Grid, 
  MoreVertical,
  CheckCircle,
  X,
  Radio
} from 'lucide-react';
import { useAuthStore } from '../../store';

const StudentDashboardHome = () => {
  const { user } = useAuthStore();
  const [showBatchSelector, setShowBatchSelector] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState('BUNIYAD NCERT (Hindi)');

  const paidBatches = ['BUNIYAD NCERT (Hindi)'];
  const freeBatches = ['Sambhav 2026 Free UPSC series ( Hindi)', 'Daily Current Affairs by Aasim Sir'];

  return (
    <div className="max-w-md mx-auto lg:max-w-4xl space-y-6">
      
      {/* Batch Selector Modal */}
      {showBatchSelector && (
         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl p-6 relative animate-[slideUp_0.3s_ease-out]">
               <button 
                  onClick={() => setShowBatchSelector(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
               >
                  <X size={20} />
               </button>
               
               <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 tracking-wider">PAID BATCHES</h3>
               <div className="space-y-2 mb-6">
                  {paidBatches.map(batch => (
                     <div 
                        key={batch}
                        onClick={() => setSelectedBatch(batch)}
                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                           selectedBatch === batch 
                           ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                           : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                     >
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{batch}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                           selectedBatch === batch ? 'border-blue-600' : 'border-slate-300'
                        }`}>
                           {selectedBatch === batch && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>}
                        </div>
                     </div>
                  ))}
               </div>

               <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 tracking-wider">FREE BATCHES</h3>
               <div className="space-y-2 mb-8">
                  {freeBatches.map(batch => (
                     <div 
                        key={batch}
                        onClick={() => setSelectedBatch(batch)}
                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                           selectedBatch === batch 
                           ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                           : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                     >
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{batch}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                           selectedBatch === batch ? 'border-blue-600' : 'border-slate-300'
                        }`}>
                           {selectedBatch === batch && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>}
                        </div>
                     </div>
                  ))}
               </div>

               <button 
                  onClick={() => setShowBatchSelector(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors"
               >
                  Confirm
               </button>
            </div>
         </div>
      )}

      {/* YOUR BATCH CARD */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl">
         {/* Background Pattern */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         
         <div className="relative z-10">
            <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">YOUR BATCH</p>
            <div className="flex justify-between items-center">
               <div 
                  onClick={() => setShowBatchSelector(true)}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <h2 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors truncate max-w-[250px] sm:max-w-md">{selectedBatch}</h2>
                  <ChevronRight size={20} className="text-slate-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
               </div>
               <button className="text-slate-400 hover:text-white">
                  <MoreVertical size={20} />
               </button>
            </div>
         </div>
      </div>

      {/* QUICK ACTIONS GRID */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
         <Link 
            to="/dashboard/batch/classes" 
            state={{ batchName: selectedBatch }}
            className="flex flex-col items-center gap-2 group"
         >
            <div className="w-14 h-14 bg-blue-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
               <Book size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">All Classes</span>
         </Link>
         
         <Link to="/dashboard/assignments" className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
               <FileText size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">All Tests</span>
         </Link>

         <Link to="/dashboard/doubts" className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 bg-purple-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-purple-600 shadow-sm border border-purple-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
               <HelpCircle size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">My Doubts</span>
         </Link>

         <Link to="/dashboard/grader" className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 bg-pink-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-pink-600 shadow-sm border border-pink-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
               <Award size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">AI Grader</span>
         </Link>
      </div>

      {/* UPCOMING EVENTS */}
      <div>
         <div className="flex justify-between items-end mb-4 px-1">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Upcoming Events (2)</h3>
            <Link 
               to="/dashboard/batch/classes" 
               state={{ batchName: selectedBatch }}
               className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
               View Schedule <ChevronRight size={14} />
            </Link>
         </div>

         <div className="space-y-4">
            {/* Event 1 - Links to Test Detail */}
            <Link to="/dashboard/assignments/1" className="block bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex gap-4">
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400 relative">
                     <FileText size={28} />
                     <div className="absolute bottom-1 right-1 w-4 h-4 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center">
                        <Clock size={10} className="text-slate-400" />
                     </div>
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">04:30 PM</span>
                        <span className="px-1.5 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold rounded uppercase">Live</span>
                     </div>
                     <h4 className="font-bold text-slate-900 dark:text-white text-base">Test • Polity : DMP 16</h4>
                     <p className="text-xs text-slate-500 mt-1">15 Mins | 10 Marks</p>
                  </div>
                  <div className="flex items-center text-slate-300">
                     <ChevronRight size={20} />
                  </div>
               </div>
            </Link>

            {/* Event 2 */}
            <Link to="/dashboard/batch/1" className="block bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-700 relative">
                     <img src="https://ui-avatars.com/api/?name=Siddharth+Arora&background=0D8ABC&color=fff" alt="Teacher" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                        <PlayCircle size={20} className="text-white drop-shadow-md" />
                     </div>
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">05:30 PM</span>
                        <span className="px-1.5 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold rounded uppercase">Live</span>
                     </div>
                     <h4 className="font-bold text-slate-900 dark:text-white text-base">Lecture • Polity</h4>
                     <p className="text-xs text-slate-500 mt-1 truncate">Indian Polity 17 : स्थानीय सरकार और...</p>
                  </div>
                  <div className="flex items-center text-slate-300">
                     <ChevronRight size={20} />
                  </div>
               </div>
            </Link>
         </div>
      </div>

      {/* MY STUDY ZONE */}
      <div>
         <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4 px-1">My Study Zone</h3>
         <div className="grid grid-cols-3 gap-3">
            <button className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
               <Layout size={24} className="text-slate-600 dark:text-slate-400" />
               <span className="text-xs font-medium text-slate-700 dark:text-slate-300">My Batches</span>
            </button>
            <Link to="/dashboard/downloads" className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
               <Download size={24} className="text-slate-600 dark:text-slate-400" />
               <span className="text-xs font-medium text-slate-700 dark:text-slate-300">My Downloads</span>
            </Link>
            <button className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
               <Grid size={24} className="text-slate-600 dark:text-slate-400" />
               <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Dashboard</span>
            </button>
         </div>
      </div>

      {/* PERFORMANCE OVERVIEW (RESTORED) */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-700">
         <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Track your progress</h3>
         <div className="grid grid-cols-3 gap-4">
             <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-800">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
                <div className="text-xs font-medium text-blue-800 dark:text-blue-300 mt-1">Modules Finished</div>
             </div>
             <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-2xl border border-purple-100 dark:border-purple-800">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">85h</div>
                <div className="text-xs font-medium text-purple-800 dark:text-purple-300 mt-1">Hours Tracked</div>
             </div>
             <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-2xl border border-green-100 dark:border-green-800">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">92%</div>
                <div className="text-xs font-medium text-green-800 dark:text-green-300 mt-1">Efficiency</div>
             </div>
         </div>
      </div>

      {/* CURRENT ASSIGNMENTS (RESTORED) */}
      <div className="pb-8">
         <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Current Assignments</h3>
            <Link to="/dashboard/assignments" className="text-blue-600 text-sm font-medium hover:underline">View All</Link>
         </div>
         <div className="space-y-3">
             {[
                { title: "Test • Polity : DMP 16", due: "Today, 04:30 PM", status: "Live", link: "/dashboard/assignments/1" },
                { title: "Critically examine Pressure Groups in India", due: "Tomorrow, 11:59 PM", status: "Pending", link: "/dashboard/assignments/2" },
                { title: "Impact of AI on Future of Work (Essay)", due: "2 days left", status: "In Progress", link: "/dashboard/assignments/3" },
             ].map((task, i) => (
                <Link key={i} to={task.link} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 hover:shadow-md transition-shadow">
                   <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 flex-shrink-0">
                      <FileText size={18} />
                   </div>
                   <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{task.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                         <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                            <Clock size={10} /> {task.due}
                         </span>
                         <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                            task.status === 'Live' ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                         }`}>
                            {task.status}
                         </span>
                      </div>
                   </div>
                   <button className="text-slate-300 hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400">
                      <ChevronRight size={20} />
                   </button>
                </Link>
             ))}
         </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default StudentDashboardHome;
