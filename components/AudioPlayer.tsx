
import React, { useState, useEffect, useRef } from 'react';
import { decodeBase64, decodeAudioData } from '../services/geminiService';

interface AudioPlayerProps {
  base64Audio: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ base64Audio }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const togglePlayback = async () => {
    if (isPlaying) {
      sourceRef.current?.stop();
      setIsPlaying(false);
      return;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const audioBytes = decodeBase64(base64Audio);
    const audioBuffer = await decodeAudioData(audioBytes, ctx, 24000, 1);
    
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    source.onended = () => setIsPlaying(false);
    
    source.start(0);
    sourceRef.current = source;
    setIsPlaying(true);
  };

  useEffect(() => {
    return () => {
      sourceRef.current?.stop();
    };
  }, []);

  return (
    <div className="flex items-center gap-6 group">
      <button
        onClick={togglePlayback}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${
          isPlaying ? 'bg-[#cc0000] hover:bg-[#990000]' : 'bg-[#121212] hover:bg-[#333333]'
        }`}
      >
        {isPlaying ? (
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        ) : (
          <svg className="w-6 h-6 fill-white ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        )}
      </button>
      <div className="flex-1">
        <div className="text-xs font-cnn font-black text-[#121212] tracking-widest uppercase mb-1">
          {isPlaying ? 'Broadcasting Audio...' : 'Play News Audio'}
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden relative">
          <div 
            className={`h-full bg-red-600 transition-all duration-300 ${isPlaying ? 'w-full animate-[shimmer_2s_infinite]' : 'w-0'}`}
          />
        </div>
      </div>
      <div className="hidden md:flex gap-1 h-8 items-center">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`w-[2px] bg-red-600 transition-all duration-200 ${isPlaying ? 'animate-bounce' : 'h-1'}`}
            style={{
              height: isPlaying ? `${Math.random() * 24 + 4}px` : '4px',
              animationDelay: `${i * 0.05}s`,
              animationDuration: '0.5s'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AudioPlayer;
