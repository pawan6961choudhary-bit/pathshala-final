
import { create } from 'zustand';

export type UserRole = 'admin' | 'student' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  batch?: string; // Assigned batch
  status?: 'active' | 'blocked';
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  sender: 'admin';
}

export interface VideoContent {
  id: string;
  title: string;
  subject: string;
  batch: string;
  type: 'youtube' | 'zoom' | 'native';
  url: string; // YouTube ID, Zoom Link, or File URL
  thumbnail?: string;
  description?: string;
  date: string;
}

export interface LiveClass {
  id: string;
  title: string;
  batch: string;
  platform: 'zoom' | 'meet' | 'youtube_live';
  link: string;
  startTime: string;
  status: 'scheduled' | 'live' | 'ended';
}

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  
  // Announcements
  announcements: Announcement[];
  addAnnouncement: (announcement: Announcement) => void;

  // Content Management
  videos: VideoContent[];
  liveClasses: LiveClass[];
  addVideo: (video: VideoContent) => void;
  deleteVideo: (id: string) => void;
  scheduleLiveClass: (liveClass: LiveClass) => void;
  deleteLiveClass: (id: string) => void;

  // User Management
  allStudents: User[]; // Mock database of students for admin
  updateStudentStatus: (id: string, status: 'active' | 'blocked') => void;
  updateStudentBatch: (id: string, batch: string) => void;
}

// Initial mock data
const initialAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Welcome to PathshalaX',
    message: 'We are glad to have you on board. Check out the new Polity modules.',
    date: new Date().toISOString(),
    sender: 'admin'
  }
];

const initialVideos: VideoContent[] = [
  { id: '1', title: 'Local Government (Panchayati Raj)', subject: 'Polity', batch: 'BUNIYAD NCERT (Hindi)', type: 'youtube', url: 'SIT_Xw7S-pU', date: '2024-09-01' },
  { id: '2', title: 'Gandhian Era - Non-Cooperation', subject: 'History', batch: 'BUNIYAD NCERT (Hindi)', type: 'youtube', url: 'Tz_85h6rVpQ', date: '2024-09-02' },
  { id: '3', title: 'Daily News Analysis - 12 Oct', subject: 'Current Affairs', batch: 'Daily Current Affairs by Aasim Sir', type: 'youtube', url: 'SIT_Xw7S-pU', date: '2024-10-12' },
];

const initialLiveClasses: LiveClass[] = [
  { id: '1', title: 'Live Doubt Session: Geography', batch: 'BUNIYAD NCERT (Hindi)', platform: 'zoom', link: 'https://zoom.us/j/123456789', startTime: '2024-10-25T10:00:00', status: 'scheduled' }
];

const initialStudents: User[] = [
    { id: '1', name: "Rahul Verma", email: "rahul@example.com", role: 'student', progress: 75, status: "active", batch: "BUNIYAD NCERT (Hindi)" } as any,
    { id: '2', name: "Priya Singh", email: "priya@example.com", role: 'student', progress: 40, status: "blocked", batch: "Sambhav 2026" } as any,
];

export const useAuthStore = create<AuthState>((set) => ({
  user: null, 
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  
  announcements: initialAnnouncements,
  addAnnouncement: (announcement) => set((state) => ({ 
    announcements: [announcement, ...state.announcements] 
  })),

  videos: initialVideos,
  liveClasses: initialLiveClasses,
  
  addVideo: (video) => set((state) => ({ videos: [video, ...state.videos] })),
  deleteVideo: (id) => set((state) => ({ videos: state.videos.filter(v => v.id !== id) })),
  
  scheduleLiveClass: (lClass) => set((state) => ({ liveClasses: [lClass, ...state.liveClasses] })),
  deleteLiveClass: (id) => set((state) => ({ liveClasses: state.liveClasses.filter(c => c.id !== id) })),

  allStudents: initialStudents,
  updateStudentStatus: (id, status) => set((state) => ({
    allStudents: state.allStudents.map(s => s.id === id ? { ...s, status } : s)
  })),
  updateStudentBatch: (id, batch) => set((state) => ({
    allStudents: state.allStudents.map(s => s.id === id ? { ...s, batch } : s)
  })),
}));
