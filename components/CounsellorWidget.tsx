
import React, { useState } from 'react';
import { Mail, X, Headphones } from 'lucide-react';

const CounsellorWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      {/* Expanded Card */}
      {isOpen && (
        <div className="mb-4 max-w-[320px] w-full bg-white p-5 rounded-2xl shadow-xl border border-slate-100 animate-[slideUp_0.3s_ease-out]">
           <div className="flex justify-between items-start mb-4">
              <div className="pr-2">
                 <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1">Talk to a counsellor</h3>
                 <p className="text-slate-500 text-sm leading-snug">Have doubts? Our support team will be happy to assist you!</p>
              </div>
              <div className="flex-shrink-0">
                 <img 
                   src="https://cdn-icons-png.flaticon.com/512/4712/4712009.png" 
                   alt="Support Agent" 
                   className="w-14 h-14 object-contain" 
                 />
              </div>
           </div>
           
           <a 
             href="mailto:JAISHARMA572007@GMAIL.COM" 
             className="flex items-center justify-center gap-2 w-full py-3 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors break-all"
           >
              <Mail size={20} fill="currentColor" />
              <span className="text-sm">JAISHARMA572007@GMAIL.COM</span>
           </a>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white text-blue-600 hover:bg-blue-50 border border-blue-100 shadow-lg px-4 py-3 rounded-full flex items-center gap-2 transition-transform hover:scale-105"
      >
        {isOpen ? (
            <>
                <X size={20} />
                <span className="font-medium text-sm">Close</span>
            </>
        ) : (
            <>
                <Headphones size={20} />
                <span className="font-medium text-sm">Contact Us</span>
            </>
        )}
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CounsellorWidget;
