
import React, { useState } from 'react';
import NewsTicker from './components/NewsTicker';
import ProcessingAgent from './components/ProcessingAgent';
import AudioPlayer from './components/AudioPlayer';
import { fetchNicheNews } from './services/geminiService';
import { NewsBriefing, ProcessingStep } from './types';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [processingStep, setProcessingStep] = useState<ProcessingStep>('idle');
  const [briefing, setBriefing] = useState<NewsBriefing | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setError(null);
    setBriefing(null);
    setProcessingStep('searching');

    try {
      // Manual transition simulation for the "Agentic" vibe
      setTimeout(() => setProcessingStep('scripting'), 3000);
      setTimeout(() => setProcessingStep('synthesizing'), 6000);
      
      const result = await fetchNicheNews(topic);
      setBriefing(result);
      setProcessingStep('completed');
    } catch (err: any) {
      console.error(err);
      setError("COMMUNICATION BLACKOUT: FAILED TO RETRIEVE FIELD DATA.");
      setProcessingStep('error');
    }
  };

  const nicheSuggestions = [
    "Underwater Basket Weaving",
    "Vintage Toaster Restoration",
    "Extreme Ironing Communities",
    "Competitive Plowing",
    "Mechanical Keyboard Switch Lubing",
    "Cloud Identification Forums",
  ];

  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col selection:bg-red-600/50">
      <NewsTicker />
      
      {/* CNN Style Header Bar */}
      <div className="bg-black border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="bg-red-600 text-white font-cnn font-black text-4xl px-3 py-1 italic tracking-tighter">NNN</div>
          <div className="h-8 w-[1px] bg-slate-700 hidden md:block"></div>
          <div className="hidden md:block">
            <div className="text-white font-cnn text-xl font-bold tracking-tight leading-none uppercase">The Niche News Anchor</div>
            <div className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">Satellite Relay: Enabled</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-cnn font-bold">
          <div className="flex items-center gap-2 text-red-500">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            LIVE
          </div>
          <div className="text-slate-400 border-l border-slate-800 pl-4">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</div>
        </div>
      </div>

      <main className="flex-1 px-4 py-8 md:px-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: CNN Style Control Center */}
          <div className="xl:col-span-4 space-y-6">
            <div className="bg-slate-900/40 border-l-4 border-red-600 p-6 shadow-xl backdrop-blur-md">
              <h2 className="text-lg font-cnn font-black mb-4 text-white flex items-center gap-3 italic">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
                TARGET ACQUISITION
              </h2>
              
              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="ENTER OBSCURE SUBJECT..."
                    className="w-full bg-black border-2 border-slate-800 rounded-none px-4 py-4 text-white font-cnn text-lg focus:outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700 font-mono text-[10px]">CMD_INPUT</div>
                </div>
                
                <button
                  type="submit"
                  disabled={processingStep !== 'idle' && processingStep !== 'completed' && processingStep !== 'error'}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-800 disabled:text-slate-600 text-white font-cnn font-black py-4 rounded-none shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-xl italic skew-x-[-10deg]"
                >
                  <span className="skew-x-[10deg]">
                    {processingStep === 'idle' || processingStep === 'completed' || processingStep === 'error' ? 'DEPLOY FIELD AGENT' : 'TRANSMITTING...'}
                  </span>
                </button>
              </form>

              <div className="mt-8">
                <div className="text-[11px] font-cnn font-bold text-slate-500 mb-3 uppercase tracking-tighter">COMMUNITY HOTSPOTS</div>
                <div className="grid grid-cols-2 gap-2">
                  {nicheSuggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setTopic(s)}
                      className="text-[11px] font-cnn font-bold px-3 py-2 border border-slate-800 hover:bg-red-600 hover:text-white text-slate-400 transition-all text-left uppercase truncate"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <ProcessingAgent step={processingStep} />
            </div>

            {briefing?.sources && (
              <div className="bg-black/40 border border-slate-800 p-6 hidden xl:block">
                <h3 className="text-xs font-cnn font-black text-red-600 uppercase mb-4 tracking-widest italic border-b border-red-600/30 pb-2">Intelligence Grounding</h3>
                <div className="space-y-4">
                  {briefing.sources.slice(0, 3).map((source, i) => (
                    <div key={i} className="flex flex-col gap-1 border-b border-slate-800 pb-3 last:border-0">
                      <div className="text-[10px] font-mono text-slate-500 uppercase">{source.source}</div>
                      <a href={source.url} target="_blank" className="text-sm font-bold text-slate-200 hover:text-red-500 transition-colors line-clamp-2 leading-tight">
                        {source.title}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: NYT Style Editorial Script & CNN Media */}
          <div className="xl:col-span-8">
            {briefing ? (
              <div className="space-y-8">
                
                {/* CNN Headline Banner */}
                <div className="bg-red-600 text-white p-6 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
                   <div className="relative z-10">
                     <div className="text-xs font-cnn font-bold opacity-80 mb-1 uppercase tracking-widest italic">Special Report</div>
                     <h2 className="text-4xl md:text-5xl font-cnn font-black italic uppercase leading-none tracking-tighter">
                        {briefing.headline}
                     </h2>
                   </div>
                   <div className="relative z-10 shrink-0">
                     <div className="text-right">
                        <div className="text-[10px] font-mono uppercase opacity-70">Location</div>
                        <div className="text-xl font-cnn font-bold italic uppercase tracking-tighter">Global Digital Network</div>
                     </div>
                   </div>
                   <div className="absolute top-0 right-[-50px] bottom-0 w-64 bg-white/10 skew-x-[-25deg]"></div>
                </div>

                {/* NYT Style Editorial Paper */}
                <article className="bg-[#fdfbf7] text-[#121212] rounded shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-1000">
                  {/* NYT Header Accent */}
                  <div className="p-8 pb-0 flex flex-col items-center">
                    <div className="w-full border-t-[3px] border-double border-[#121212] mb-1"></div>
                    <div className="w-full border-t border-[#121212] mb-8"></div>
                    
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                      <div className="font-nyt font-bold text-sm uppercase tracking-[0.3em] text-[#121212]">Teleprompter Transcript</div>
                      <h1 className="font-nyt-title font-black text-5xl italic leading-tight px-4">
                        {briefing.headline.toLowerCase().replace(/^\w/, c => c.toUpperCase())}
                      </h1>
                      <div className="flex items-center justify-center gap-4 py-4">
                        <span className="h-[1px] w-12 bg-slate-300"></span>
                        <div className="font-nyt text-sm italic text-slate-500 uppercase tracking-widest">Digital Dispatch No. 4,102</div>
                        <span className="h-[1px] w-12 bg-slate-300"></span>
                      </div>
                    </div>
                  </div>

                  <div className="px-10 py-12 md:px-20 max-w-4xl mx-auto">
                    {/* Audio Player Integration */}
                    {briefing.audioBase64 && (
                      <div className="mb-12 bg-slate-100/50 p-6 rounded border border-slate-200">
                        <AudioPlayer base64Audio={briefing.audioBase64} />
                      </div>
                    )}

                    {/* NYT Body Text */}
                    <div className="font-nyt text-2xl leading-[1.6] text-[#121212] first-letter:float-left first-letter:text-8xl first-letter:pr-4 first-letter:font-nyt-title first-letter:font-black first-letter:text-[#121212] first-letter:leading-none">
                      {briefing.script.split('\n').map((para, idx) => (
                        <p key={idx} className="mb-8 indent-8 first:indent-0">
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="mt-16 pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-start gap-8 opacity-60">
                      <div className="max-w-xs font-nyt text-sm italic leading-relaxed">
                        This briefing was synthesized using the NNN narrative engine. Data collected from verified obscure community outlets and hobbyist forums worldwide.
                      </div>
                      <div className="font-nyt text-xs text-right uppercase tracking-[0.2em] font-bold">
                        Section: Digital Culture<br />
                        Column: The Obscure Edge
                      </div>
                    </div>
                  </div>
                </article>

              </div>
            ) : processingStep === 'idle' ? (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-center p-12 border-2 border-slate-800/50 bg-slate-900/10 relative overflow-hidden group">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                
                <div className="w-24 h-24 bg-red-600/10 rounded-full flex items-center justify-center mb-8 relative">
                  <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20"></div>
                  <svg className="w-12 h-12 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M11 7h2v5h-2zm0 6h2v2h-2z"/>
                  </svg>
                </div>
                
                <h3 className="text-3xl font-cnn font-black text-slate-100 mb-4 tracking-tighter uppercase italic">Ready for Transmission</h3>
                <p className="text-lg text-slate-500 font-cnn max-w-md leading-tight uppercase font-bold tracking-tight">
                  ENTER A TOPIC TO ACTIVATE SATELLITE GROUNDING AND SCRIPT SYNTHESIS
                </p>
                
                <div className="mt-10 flex gap-4">
                  <div className="px-4 py-1 bg-slate-800 text-[10px] font-mono text-slate-400 uppercase tracking-widest border border-slate-700">Protocol: NNN-2025</div>
                  <div className="px-4 py-1 bg-slate-800 text-[10px] font-mono text-slate-400 uppercase tracking-widest border border-slate-700">Encryption: AES-256</div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="h-32 bg-red-900/20 rounded-none animate-pulse"></div>
                <div className="h-[800px] bg-white/5 rounded-none border border-slate-800 animate-pulse"></div>
              </div>
            )}
          </div>

        </div>
      </main>

      <footer className="px-8 py-10 border-t border-slate-900 bg-black text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <div className="bg-red-600 text-white font-cnn font-black text-2xl px-2 py-0 inline-block italic mb-2">NNN</div>
          <p className="text-[11px] font-cnn font-bold text-slate-600 tracking-tight uppercase">
            © 2025 NICHE NEWS NETWORK. ALL DATA RIGHTS RESERVED. BROACAST SIGNAL VERIFIED.
          </p>
        </div>
        <div className="flex gap-8">
           <div className="text-right">
             <div className="text-[9px] font-mono text-slate-700 uppercase mb-1">System Status</div>
             <div className="text-xs font-cnn font-bold text-green-600 uppercase italic tracking-tighter">Operational / Secure</div>
           </div>
           <div className="text-right">
             <div className="text-[9px] font-mono text-slate-700 uppercase mb-1">Grounding Tool</div>
             <div className="text-xs font-cnn font-bold text-blue-500 uppercase italic tracking-tighter">Google Search 3.0</div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
