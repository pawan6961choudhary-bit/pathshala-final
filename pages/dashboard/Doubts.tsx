
import React from 'react';
import { HelpCircle, MessageSquare, CheckCircle, Search } from 'lucide-react';

const StudentDoubts = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Doubts</h2>
        <p className="text-slate-500 dark:text-slate-400">Ask questions and get answers from experts</p>
      </div>

      {/* Ask Doubt Section */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm mb-8">
         <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <HelpCircle className="text-blue-600" size={20} />
            Ask a New Doubt
         </h3>
         <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
               <select className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-blue-500 dark:text-white">
                  <option>Select Subject</option>
                  <option>Polity</option>
                  <option>Economy</option>
                  <option>History</option>
               </select>
               <select className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-blue-500 dark:text-white">
                  <option>Select Chapter</option>
                  <option>Chapter 1</option>
                  <option>Chapter 2</option>
               </select>
            </div>
            <textarea 
               placeholder="Type your question here..." 
               className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm h-32 resize-none focus:outline-none focus:border-blue-500 dark:text-white"
            ></textarea>
            <div className="flex justify-end">
               <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium text-sm transition-colors">
                  Submit Doubt
               </button>
            </div>
         </div>
      </div>

      {/* Recent Doubts List */}
      <h3 className="font-bold text-slate-900 dark:text-white mb-4">Recent Queries</h3>
      <div className="space-y-4">
         {[
            { q: "What is the difference between Article 32 and Article 226?", subject: "Polity", status: "Resolved", time: "2 hours ago" },
            { q: "Explain the concept of GDP Deflator with an example.", subject: "Economy", status: "Pending", time: "5 hours ago" },
            { q: "Role of Lord Dalhousie in modernizing India?", subject: "History", status: "Resolved", time: "1 day ago" }
         ].map((doubt, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{doubt.subject}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${doubt.status === 'Resolved' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}`}>
                     {doubt.status}
                  </span>
               </div>
               <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">{doubt.q}</h4>
               <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <MessageSquare size={14} />
                  <span>{doubt.status === 'Resolved' ? '1 Answer' : 'Waiting for faculty'}</span>
                  <span>•</span>
                  <span>{doubt.time}</span>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default StudentDoubts;
