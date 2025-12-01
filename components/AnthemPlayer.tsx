
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Loader2 } from 'lucide-react';

const AnthemPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reliable source for background music since direct song links are unstable
  const ANTHEM_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handlePlay = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsPlaying(false);
      return; 
    }

    setIsLoading(true);
    
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio(ANTHEM_URL);
        audioRef.current.volume = 0.5; // Moderate volume
        
        // Add error listener
        audioRef.current.onerror = (e) => {
          console.error("Audio Source Error", e);
          setIsLoading(false);
          setIsPlaying(false);
          alert("Unable to play anthem. Audio source unavailable.");
        };
      }
      
      await audioRef.current.play();
      setIsPlaying(true);

      // Stop after ~15 seconds as requested
      timeoutRef.current = setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
          setIsPlaying(false);
        }
      }, 15000); // 15 seconds

    } catch (e) {
      console.error("Audio Playback Error:", e);
      alert("Could not play anthem. Please check your internet connection.");
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 shadow-lg">
      <div className="flex-1">
        <h3 className="text-white font-medium text-sm">PathshalaX Anthem</h3>
        <p className="text-white/60 text-xs">Motivational Tune • 15s Preview</p>
      </div>
      <button
        onClick={handlePlay}
        disabled={isLoading}
        className="w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center hover:bg-blue-50 transition-colors shadow-md"
      >
        {isLoading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : isPlaying ? (
          <Pause size={18} fill="currentColor" />
        ) : (
          <Play size={18} fill="currentColor" className="ml-0.5" />
        )}
      </button>
    </div>
  );
};

export default AnthemPlayer;