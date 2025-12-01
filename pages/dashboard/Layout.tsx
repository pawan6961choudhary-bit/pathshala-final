
import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  LogOut, 
  Menu,
  X,
  Bell,
  User as UserIcon,
  ShoppingBag,
  Users,
  Moon,
  FileText,
  Info,
  Phone,
  ChevronRight,
  Download,
  LayoutDashboard,
  Book,
  Library
} from 'lucide-react';
import { useAuthStore } from '../../store';

const StudentDashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { user, logout, announcements } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Home', path: '/dashboard' },
    { icon: Book, label: 'All Classes', path: '/dashboard/batch/classes' },
    { icon: FileText, label: 'Test Series', path: '/dashboard/assignments' },
    { icon: ShoppingBag, label: 'Store', path: '/dashboard/projects' },
    { icon: Users, label: 'Study Groups', path: '/dashboard/group' },
    { icon: Phone, label: 'Contact Us', path: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex font-sans transition-colors duration-200">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* About Us Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
             <button 
               onClick={() => setShowAboutModal(false)}
               className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
             >
               <X size={20} />
             </button>
             <div className="flex items-center gap-2 text-blue-600 mb-4">
                <BookOpen size={28} />
                <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">PathshalaX</span>
             </div>
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">About Us</h3>
             <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
               PathshalaX is a premium AI-powered educational platform dedicated to UPSC CSE preparation. 
               We combine India's top educators with cutting-edge technology to provide a personalized, 
               interactive, and data-driven learning experience.
             </p>
             <div className="text-xs text-slate-400">
               Version 1.0.0 • Made with ❤️ by Jai Sharma
             </div>
          </div>
        </div>
      )}

      {/* Sidebar - Profile Drawer Style */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 flex flex-col shadow-lg
      `}>
        {/* Profile Header */}
        <div className="pt-8 pb-4 px-6">
           <div className="flex items-center gap-4 mb-1">
              <div className="w-14 h-14 rounded-full bg-blue-100 overflow-hidden border-2 border-white shadow-md">
                 {user?.avatar ? (
                   <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center text-blue-600 font-bold text-xl">
                      {user?.name?.[0] || 'U'}
                   </div>
                 )}
              </div>
              <div className="flex-1 min-w-0">
                 <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                    Hi, {user?.name?.split(' ')[0] || 'Student'}
                 </h2>
                 <Link 
                   to="/dashboard/settings" 
                   onClick={() => setSidebarOpen(false)}
                   className="text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 font-medium"
                 >
                   View profile
                 </Link>
              </div>
           </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 space-y-3 mb-4">
           <button className="w-full flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
              <ShoppingBag size={20} className="text-slate-600 dark:text-slate-400 group-hover:text-blue-600 transition-colors"/>
              <span className="font-semibold text-sm text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white">My Purchases</span>
           </button>
        </div>

        {/* Scrollable Menu */}
        <nav className="flex-1 overflow-y-auto px-2 pb-4 space-y-1">
           {/* Toggles */}
           <div 
             onClick={toggleDarkMode}
             className="flex items-center justify-between px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
           >
              <div className="flex items-center gap-4">
                 <Moon size={20} />
                 <span className="font-medium text-sm">Dark Mode</span>
              </div>
              <div className={`w-10 h-5 bg-slate-200 dark:bg-blue-600 rounded-full relative transition-colors duration-300`}>
                 <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm transition-transform duration-300 ${isDarkMode ? 'translate-x-5' : ''}`}></div>
              </div>
           </div>

           <NavLink
              to="/dashboard/downloads"
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center justify-between px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer mb-2
                ${isActive ? 'bg-blue-50 dark:bg-slate-700/50 text-blue-600 dark:text-blue-400' : ''}
              `}
           >
              <div className="flex items-center gap-4">
                 <Download size={20} />
                 <span className="font-medium text-sm">Offline Downloads</span>
              </div>
              <ChevronRight size={16} className="text-slate-300 dark:text-slate-500" />
           </NavLink>
           
           <div className="border-t border-slate-100 dark:border-slate-700 my-2"></div>

           {/* Links */}
           {menuItems.map((item, idx) => (
             <NavLink
               key={idx}
               to={item.path}
               onClick={() => setSidebarOpen(false)}
               end={item.path === '/dashboard'}
               className={({ isActive }) => `
                 flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors
                 ${isActive
                   ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400' 
                   : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'}
               `}
             >
               <div className="flex items-center gap-4">
                 <item.icon size={20} strokeWidth={1.5} />
                 <span>{item.label}</span>
               </div>
               <ChevronRight size={16} className="text-slate-300 dark:text-slate-600" />
             </NavLink>
           ))}

           {/* About Us (Custom Handler) */}
           <button
             onClick={() => {
                setShowAboutModal(true);
                setSidebarOpen(false);
             }}
             className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
           >
               <div className="flex items-center gap-4">
                 <Info size={20} strokeWidth={1.5} />
                 <span>About Us</span>
               </div>
               <ChevronRight size={16} className="text-slate-300 dark:text-slate-600" />
           </button>

        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-4 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
           >
              <LogOut size={20} />
              <span className="font-medium text-sm">Logout</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 sm:px-8 flex-shrink-0 transition-colors">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
                 Hello, learners 👏
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Date Function */}
             <div className="hidden sm:block text-sm text-slate-500 dark:text-slate-400 font-medium border-r border-slate-200 dark:border-slate-700 pr-4 mr-1">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
             </div>

            {/* Announcement Bell */}
            <div className="relative">
              <button 
                onClick={() => setShowAnnouncements(!showAnnouncements)}
                className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
              >
                <Bell size={20} />
                {announcements.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
                )}
              </button>

              {showAnnouncements && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2 z-50 animate-[fadeIn_0.2s_ease-out]">
                   <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                      <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Announcements</h3>
                   </div>
                   <div className="max-h-64 overflow-y-auto">
                      {announcements.length === 0 ? (
                        <div className="px-4 py-8 text-center text-slate-400 text-sm">No new announcements</div>
                      ) : (
                        announcements.map((ann) => (
                          <div key={ann.id} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 border-b border-slate-50 dark:border-slate-700 last:border-0">
                            <p className="text-xs text-slate-400 mb-1">{new Date(ann.date).toLocaleString()}</p>
                            <h4 className="font-medium text-slate-800 dark:text-slate-200 text-sm mb-1">{ann.title}</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{ann.message}</p>
                          </div>
                        ))
                      )}
                   </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-8">
          <Outlet />
        </div>
      </main>

      {/* Right Sidebar (Desktop only) */}
      <aside className="hidden xl:block w-72 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 p-6 overflow-y-auto transition-colors">
         <div className="mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Community Activity</h3>
            <div className="space-y-4">
              {[
                { name: "Rahul S.", action: "completed", target: "Polity Quiz", time: "2m ago" },
                { name: "Priya M.", action: "joined", target: "Geography Group", time: "15m ago" },
                { name: "Amit K.", action: "asked doubt", target: "Economics", time: "1h ago" },
              ].map((activity, i) => (
                <div key={i} className="flex gap-3 items-start border-b border-slate-50 dark:border-slate-700 pb-3 last:border-0">
                   <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-500 dark:text-slate-400">
                      {activity.name[0]}
                   </div>
                   <div>
                      <p className="text-xs text-slate-800 dark:text-slate-300 leading-snug">
                        <span className="font-semibold">{activity.name}</span> {activity.action} <span className="text-blue-600 dark:text-blue-400">{activity.target}</span>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{activity.time}</p>
                   </div>
                </div>
              ))}
            </div>
         </div>
      </aside>
    </div>
  );
};

export default StudentDashboardLayout;
