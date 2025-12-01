
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Users, Video, MessageSquare, LogOut, Bell, Search, Plus, 
    LayoutDashboard, BookOpen, Menu, X, User as UserIcon, Trash2,
    Youtube, Video as VideoIcon, FileText, Calendar
} from 'lucide-react';
import { useAuthStore, VideoContent, LiveClass } from '../../store';

const AdminDashboard = () => {
  const { 
      user, logout, addAnnouncement, 
      videos, addVideo, deleteVideo, 
      liveClasses, scheduleLiveClass, deleteLiveClass,
      allStudents, updateStudentStatus, updateStudentBatch
  } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  // Forms State
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementTitle, setAnnouncementTitle] = useState('');
  
  const [newVideo, setNewVideo] = useState<Partial<VideoContent>>({ type: 'youtube', batch: 'BUNIYAD NCERT (Hindi)' });
  const [newLiveClass, setNewLiveClass] = useState<Partial<LiveClass>>({ platform: 'zoom', batch: 'BUNIYAD NCERT (Hindi)' });

  const batches = [
      'BUNIYAD NCERT (Hindi)', 
      'Sambhav 2026 Free UPSC series ( Hindi)', 
      'Daily Current Affairs by Aasim Sir',
      'Foundation Prarambh 2028'
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (announcementTitle && announcementText) {
      addAnnouncement({
        id: Date.now().toString(),
        title: announcementTitle,
        message: announcementText,
        date: new Date().toISOString(),
        sender: 'admin'
      });
      setAnnouncementTitle('');
      setAnnouncementText('');
      alert('Announcement posted!');
    }
  };

  const handleAddVideo = (e: React.FormEvent) => {
      e.preventDefault();
      if(newVideo.title && newVideo.url && newVideo.subject) {
          addVideo({
              id: Date.now().toString(),
              title: newVideo.title!,
              subject: newVideo.subject!,
              batch: newVideo.batch!,
              type: newVideo.type as 'youtube'|'zoom'|'native',
              url: newVideo.url!,
              date: new Date().toISOString().split('T')[0]
          });
          setNewVideo({ type: 'youtube', batch: 'BUNIYAD NCERT (Hindi)', title: '', url: '', subject: '' });
          alert("Video added successfully to " + newVideo.batch);
      }
  };

  const handleScheduleLive = (e: React.FormEvent) => {
      e.preventDefault();
      if(newLiveClass.title && newLiveClass.link) {
          scheduleLiveClass({
              id: Date.now().toString(),
              title: newLiveClass.title!,
              batch: newLiveClass.batch!,
              platform: newLiveClass.platform as any,
              link: newLiveClass.link!,
              startTime: newLiveClass.startTime || new Date().toISOString(),
              status: 'scheduled'
          });
          setNewLiveClass({ platform: 'zoom', batch: 'BUNIYAD NCERT (Hindi)', title: '', link: '' });
          alert("Live Class Scheduled!");
      }
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Users, label: 'Students' },
    { icon: Video, label: 'Content Management' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <BookOpen className="text-blue-600 mr-2" size={24} />
          <div className="flex flex-col">
             <span className="font-bold text-lg text-slate-900 leading-none">PathshalaX</span>
             <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Admin Panel</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => { setActiveTab(item.label); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.label ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
           <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50">
             <LogOut size={20} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-500"><Menu size={24} /></button>
            <h1 className="text-lg font-semibold text-slate-900">Admin Dashboard - {activeTab}</h1>
          </div>
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">A</div>
        </header>

        <div className="flex-1 overflow-auto p-4 sm:p-8 space-y-6">
            
            {/* --- DASHBOARD TAB --- */}
            {activeTab === 'Dashboard' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"><p className="text-slate-500 text-sm">Total Students</p><p className="text-3xl font-bold mt-1 text-slate-900">{allStudents.length}</p></div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"><p className="text-slate-500 text-sm">Total Videos</p><p className="text-3xl font-bold mt-1 text-blue-600">{videos.length}</p></div>
                    
                    {/* Announcement Form */}
                    <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-4"><Bell size={18} className="text-blue-600"/> Post Announcement</h3>
                        <form onSubmit={handlePostAnnouncement} className="space-y-3">
                            <input type="text" placeholder="Title" value={announcementTitle} onChange={e => setAnnouncementTitle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm" required />
                            <textarea placeholder="Message..." value={announcementText} onChange={e => setAnnouncementText(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm h-24 resize-none" required />
                            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium">Post</button>
                        </form>
                    </div>
                </div>
            )}

            {/* --- STUDENTS TAB --- */}
            {activeTab === 'Students' && (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100"><h2 className="font-bold text-lg text-slate-900">Manage Students</h2></div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
                                <tr><th className="px-6 py-4">Name</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Batch</th><th className="px-6 py-4 text-right">Actions</th></tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {allStudents.map(student => (
                                <tr key={student.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{student.name}<div className="text-xs text-slate-500">{student.email}</div></td>
                                    <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{student.status}</span></td>
                                    <td className="px-6 py-4">{student.batch || 'None'}</td>
                                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                                        <button onClick={() => updateStudentStatus(student.id, student.status === 'active' ? 'blocked' : 'active')} className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded">
                                            {student.status === 'active' ? 'Block' : 'Unblock'}
                                        </button>
                                        <select 
                                            value={student.batch} 
                                            onChange={(e) => updateStudentBatch(student.id, e.target.value)}
                                            className="text-xs p-1 border border-slate-200 rounded"
                                        >
                                            <option value="">No Batch</option>
                                            {batches.map(b => <option key={b} value={b}>{b.substring(0, 20)}...</option>)}
                                        </select>
                                    </td>
                                </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- CONTENT MANAGEMENT TAB --- */}
            {activeTab === 'Content Management' && (
                <div className="space-y-6">
                    {/* Add Video Form */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-4"><Video size={18} className="text-blue-600"/> Upload / Add Video</h3>
                        <form onSubmit={handleAddVideo} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Video Title" value={newVideo.title} onChange={e => setNewVideo({...newVideo, title: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" required />
                            <input type="text" placeholder="Subject (e.g. Polity)" value={newVideo.subject} onChange={e => setNewVideo({...newVideo, subject: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" required />
                            <select value={newVideo.batch} onChange={e => setNewVideo({...newVideo, batch: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                                {batches.map(b => <option key={b} value={b}>{b}</option>)}
                            </select>
                            <select value={newVideo.type} onChange={e => setNewVideo({...newVideo, type: e.target.value as any})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                                <option value="youtube">YouTube Embed (ID)</option>
                                <option value="zoom">Zoom Link</option>
                                <option value="native">Native Upload (Simulated)</option>
                            </select>
                            <input type="text" placeholder={newVideo.type === 'youtube' ? "YouTube Video ID (e.g. dQw4w9WgXcQ)" : "URL / File Path"} value={newVideo.url} onChange={e => setNewVideo({...newVideo, url: e.target.value})} className="md:col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" required />
                            <div className="md:col-span-2">
                                <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
                                    <Plus size={16}/> Add to Course
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Schedule Live Class */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-4"><Calendar size={18} className="text-red-600"/> Schedule Live Class</h3>
                        <form onSubmit={handleScheduleLive} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Class Title" value={newLiveClass.title} onChange={e => setNewLiveClass({...newLiveClass, title: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" required />
                            <select value={newLiveClass.platform} onChange={e => setNewLiveClass({...newLiveClass, platform: e.target.value as any})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                                <option value="zoom">Zoom Meeting</option>
                                <option value="meet">Google Meet</option>
                                <option value="youtube_live">YouTube Live</option>
                            </select>
                            <select value={newLiveClass.batch} onChange={e => setNewLiveClass({...newLiveClass, batch: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                                {batches.map(b => <option key={b} value={b}>{b}</option>)}
                            </select>
                            <input type="text" placeholder="Meeting Link" value={newLiveClass.link} onChange={e => setNewLiveClass({...newLiveClass, link: e.target.value})} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm" required />
                            <div className="md:col-span-2">
                                <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
                                    <Plus size={16}/> Schedule Class
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Content List */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <h3 className="font-bold text-slate-900 mb-4">Active Content Library</h3>
                        <div className="space-y-3">
                            {videos.map(v => (
                                <div key={v.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg ${v.type === 'youtube' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {v.type === 'youtube' ? <Youtube size={20}/> : <VideoIcon size={20}/>}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm text-slate-900">{v.title}</p>
                                            <p className="text-xs text-slate-500">{v.subject} • {v.batch}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => deleteVideo(v.id)} className="text-red-500 hover:text-red-700 p-2"><Trash2 size={18}/></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
