import React from 'react';
import { useAuthStore } from '../../store';
import { Camera, Save } from 'lucide-react';

const StudentSettings = () => {
  const { user } = useAuthStore();

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Profile Settings</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8">
           <div className="flex flex-col items-center mb-8">
              <div className="relative">
                 <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden">
                    <img src={user?.avatar || "https://via.placeholder.com/150"} className="w-full h-full object-cover" />
                 </div>
                 <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                    <Camera size={16} />
                 </button>
              </div>
              <h3 className="mt-4 font-bold text-lg text-slate-900">{user?.name}</h3>
              <p className="text-slate-500 text-sm">{user?.role}</p>
           </div>

           <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <input type="text" defaultValue={user?.name} className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <input type="email" defaultValue={user?.email} className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" />
                 </div>
              </div>
              <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" />
              </div>

              <button type="button" className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                 <Save size={18} /> Update Profile
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default StudentSettings;