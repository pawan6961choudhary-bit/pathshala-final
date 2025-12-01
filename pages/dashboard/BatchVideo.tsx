
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, Bookmark, FileText } from 'lucide-react';
import { useAuthStore } from '../../store';

const StudentBatchVideo = () => {
  const { batchId } = useParams(); // Using batchId parameter as videoId in this context
  const { videos } = useAuthStore();
  
  // Find the video in the global store
  const video = videos.find(v => v.id === batchId);

  if (!video) {
      return (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center p-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Video Not Found</h2>
              <p className="text-slate-500">The content you are looking for does not exist or has been removed.</p>
              <Link to="/dashboard/batch/classes" className="mt-4 text-blue-600 font-bold hover:underline">Back to Classes</Link>
          </div>
      );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
           {/* Player Container */}
           <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative group">
              {video.type === 'youtube' ? (
                 <iframe 
                    width="100%" height="100%" 
                    src={`https://www.youtube.com/embed/${video.url}`}
                    title={video.title}
                    frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
                    className="w-full h-full"
                 ></iframe>
              ) : video.type === 'zoom' ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-blue-900 text-white p-6 text-center">
                      <h3 className="text-2xl font-bold mb-4">Zoom Meeting Class</h3>
                      <p className="mb-6 opacity-80">This class is hosted on Zoom. Click below to join.</p>
                      <a href={video.url} target="_blank" rel="noreferrer" className="bg-white text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                          Join Meeting
                      </a>
                  </div>
              ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-white text-center">
                      <p>Native Video Player Placeholder</p>
                      <p className="text-xs opacity-50 text-slate-400 mt-2">{video.url}</p>
                  </div>
              )}
           </div>

           <div className="mt-6">
              <div className="flex justify-between items-start gap-4">
                 <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight">{video.title}</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{video.subject} • {video.batch}</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"><Share2 size={20} /></button>
                    <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"><Bookmark size={20} /></button>
                 </div>
              </div>

              <div className="py-6 border-t border-slate-200 dark:border-slate-700 mt-6">
                 <h3 className="font-bold text-slate-900 dark:text-white mb-2">Description</h3>
                 <p className="text-slate-600 dark:text-slate-300 text-sm">
                    This is a comprehensive session on {video.subject} for the {video.batch}. 
                    Please ensure you have reviewed the previous class notes before proceeding.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StudentBatchVideo;
