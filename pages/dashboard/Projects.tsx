
import React from 'react';
import { Search, SlidersHorizontal, ChevronRight } from 'lucide-react';

const StudentProjects = () => {
  const batches = [
    {
      id: 1,
      name: "प्रारंभ 2028",
      subtext: "Foundation",
      target: "UPSC 2028",
      status: "Ongoing",
      startDate: "Started on 8th Sep'25",
      price: "₹32000",
      originalPrice: "₹62999",
      discount: "49% OFF",
      colorFrom: "from-blue-200",
      colorTo: "to-blue-100",
      accent: "text-blue-900",
      image: "https://ui-avatars.com/api/?name=Alakh+Pandey&background=0D8ABC&color=fff&size=400",
      tag: "हिन्दी"
    },
    {
      id: 2,
      name: "Prahar 5.0",
      subtext: "Foundation",
      target: "UPSC 2026",
      status: "New Batch",
      startDate: "Starts on 1st Oct'25",
      price: "₹15000",
      originalPrice: "₹29999",
      discount: "50% OFF",
      colorFrom: "from-cyan-100",
      colorTo: "to-emerald-50",
      accent: "text-emerald-900",
      image: "https://ui-avatars.com/api/?name=Teacher+Two&background=10B981&color=fff&size=400",
      tag: ""
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      {/* Header Search */}
      <div className="flex items-center gap-4 sticky top-0 bg-slate-50 dark:bg-slate-900 z-10 py-2">
         <button className="p-2 text-slate-900 dark:text-white">
            <div className="space-y-1.5 w-6">
               <span className="block w-full h-0.5 bg-current"></span>
               <span className="block w-3/4 h-0.5 bg-current"></span>
               <span className="block w-1/2 h-0.5 bg-current"></span>
            </div>
         </button>
         <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for batches" 
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
         </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
         <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
            All Filters <SlidersHorizontal size={14} />
         </button>
         <button className="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap hover:border-blue-500 hover:text-blue-600 transition-colors">
            Online
         </button>
         <button className="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap hover:border-blue-500 hover:text-blue-600 transition-colors">
            Offline
         </button>
         <button className="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap hover:border-blue-500 hover:text-blue-600 transition-colors">
            Target Year ▼
         </button>
      </div>

      {/* Batch Cards */}
      <div className="space-y-6">
         {batches.map(batch => (
            <div key={batch.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
               {/* Card Top / Visual */}
               <div className={`h-48 bg-gradient-to-r ${batch.colorFrom} ${batch.colorTo} relative`}>
                  <div className="absolute inset-0 p-6 flex flex-col justify-center">
                     <h2 className={`text-4xl font-bold ${batch.accent} mb-1 tracking-tight`}>{batch.name}</h2>
                     <p className="text-slate-600 dark:text-slate-800 font-medium opacity-80">PathshalaX Exclusive</p>
                  </div>
                  {/* Image cutout effect */}
                  <div className="absolute bottom-0 right-4 w-40 h-48">
                     <img src={batch.image} alt="Educator" className="w-full h-full object-cover object-top drop-shadow-xl" />
                  </div>
               </div>

               {/* Card Content */}
               <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                     <div>
                        <span className="text-orange-500 font-bold text-sm">{batch.subtext}</span>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{batch.name}</h3>
                     </div>
                     {batch.tag && (
                        <span className="px-2 py-1 border border-slate-300 rounded text-xs font-bold text-slate-600 dark:text-slate-300">
                           {batch.tag}
                        </span>
                     )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                     <span className="flex items-center gap-1"><span className="w-3 h-4 border border-current rounded-sm inline-block"></span> {batch.target}</span>
                     <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                     <span className="flex items-center gap-1 text-red-500 font-medium">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> {batch.status}
                     </span>
                     <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                     <span>{batch.startDate}</span>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-700 pt-4 flex items-center justify-between">
                     <div>
                        <div className="flex items-baseline gap-2">
                           <span className="text-xl font-bold text-slate-900 dark:text-white">{batch.price}</span>
                           <span className="text-sm text-slate-400 line-through">{batch.originalPrice}</span>
                        </div>
                        <span className="text-green-600 font-bold text-xs">{batch.discount}</span>
                     </div>
                     <div className="flex gap-3">
                        <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors">
                           Buy Now
                        </button>
                        <button className="p-2.5 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                           <ChevronRight size={20} className="text-slate-600 dark:text-slate-400" />
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default StudentProjects;
