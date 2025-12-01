
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Upload, FileText, AlertCircle } from 'lucide-react';

const StudentTestDetail = () => {
  const navigate = useNavigate();
  const { testId } = useParams();

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
           <h1 className="text-xl font-bold text-slate-900 dark:text-white">Polity : DMP 16</h1>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white">Total Marks: 10</h3>

        {/* Question Paper Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
           <div className="flex justify-between items-start mb-6">
              <div className="max-w-[70%]">
                 <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Question Paper</h3>
                 <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    You can view as well as download the Question Paper here.
                 </p>
              </div>
              <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center transform rotate-3">
                 <FileText size={32} className="text-green-500" />
              </div>
           </div>
           <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20">
              <Download size={20} />
              Download
           </button>
        </div>

        {/* Answer Sheet Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
           <div className="flex justify-between items-start mb-6">
              <div className="max-w-[70%]">
                 <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Answer Sheet</h3>
                 <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-1">
                    You have to upload your Answer sheet in PDF format.
                 </p>
                 <p className="text-xs text-slate-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    Maximum file size should not exceed 25mb.
                 </p>
              </div>
              <div className="w-16 h-16 bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl flex items-center justify-center transform -rotate-3">
                 <Upload size={32} className="text-yellow-500" />
              </div>
           </div>
           <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20">
              <Upload size={20} />
              Submit your Answer
           </button>
        </div>
      </div>
    </div>
  );
};

export default StudentTestDetail;
