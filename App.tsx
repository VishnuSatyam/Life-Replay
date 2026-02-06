
import React, { useState, useCallback, useEffect } from 'react';
import MemoryUploader from './components/MemoryUploader';
import InsightCardItem from './components/InsightCardItem';
import ChatInterface from './components/ChatInterface';
import { Memory, InsightCard } from './types';
import { generateInsights } from './services/geminiService';

const App: React.FC = () => {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [insights, setInsights] = useState<InsightCard[]>([]);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat'>('dashboard');

  const handleUpload = useCallback((memory: Memory) => {
    setMemories(prev => [memory, ...prev]);
  }, []);

  const handleGenerateInsights = async () => {
    if (memories.length === 0) return;
    setIsGeneratingInsights(true);
    try {
      const newInsights = await generateInsights(memories);
      setInsights(newInsights);
    } catch (error) {
      console.error("Failed to generate insights", error);
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  // Initial greeting or simple analysis could go here
  useEffect(() => {
    if (memories.length >= 3 && insights.length === 0) {
      handleGenerateInsights();
    }
  }, [memories.length, insights.length]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <div>
               <h1 className="text-xl font-bold text-gray-900 tracking-tight">Life Replay</h1>
               <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider -mt-1">Personal AI Analyst</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-1 bg-gray-100/50 p-1 rounded-full">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Analysis
            </button>
            <button 
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'chat' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Ask Anything
            </button>
          </nav>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full border border-green-100">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                <span className="text-[10px] font-bold text-green-600 uppercase">Private & Secure</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sidebar: Upload & Storage */}
            <div className="lg:col-span-4 space-y-8">
              <section>
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Input Streams
                </h2>
                <MemoryUploader onUpload={handleUpload} />
              </section>

              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    Recent Memory Vault
                  </h2>
                  <span className="text-xs text-gray-500 font-medium">{memories.length} files</span>
                </div>
                <div className="bg-white rounded-3xl border border-gray-100 p-4 space-y-3 max-h-[400px] overflow-y-auto">
                  {memories.length === 0 ? (
                    <div className="py-12 text-center text-gray-400">
                       <p className="text-sm">No memories added yet.</p>
                       <p className="text-[10px] mt-1 italic">Your history is safe with you.</p>
                    </div>
                  ) : (
                    memories.map(m => (
                      <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                         <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                           m.type === 'image' ? 'bg-blue-50 text-blue-500' :
                           m.type === 'audio' ? 'bg-purple-50 text-purple-500' :
                           'bg-gray-50 text-gray-500'
                         }`}>
                           {m.type === 'image' && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                           {m.type === 'audio' && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}
                           {m.type === 'pdf' && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
                           {m.type === 'text' && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">{m.fileName}</p>
                            <p className="text-[10px] text-gray-400">{new Date(m.timestamp).toLocaleString()}</p>
                         </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            {/* Right Main Column: Analysis */}
            <div className="lg:col-span-8 space-y-8">
               <section>
                 <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Life Insights</h2>
                      <p className="text-sm text-gray-500">Deep patterns derived from your multimodal history.</p>
                    </div>
                    <button 
                      onClick={handleGenerateInsights}
                      disabled={isGeneratingInsights || memories.length < 1}
                      className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:bg-gray-300 transition-all active:scale-95"
                    >
                      {isGeneratingInsights ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Analysing...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Update Insights
                        </>
                      )}
                    </button>
                 </div>

                 {insights.length === 0 ? (
                   <div className="bg-white rounded-3xl border-2 border-dashed border-gray-100 p-20 text-center space-y-6">
                      <div className="w-20 h-20 bg-indigo-50 rounded-full mx-auto flex items-center justify-center text-indigo-200">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                         </svg>
                      </div>
                      <div className="max-w-md mx-auto">
                        <h3 className="text-xl font-bold text-gray-800">Your Story is Waiting</h3>
                        <p className="text-gray-500 mt-2">The more data you provide, the more specific and helpful the AI Analyst becomes. Start by uploading a few screenshots or voice notes.</p>
                      </div>
                   </div>
                 ) : (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {insights.map(insight => (
                       <InsightCardItem key={insight.id} insight={insight} />
                     ))}
                   </div>
                 )}
               </section>

               {/* Growth Summary Mockup / Visual */}
               {insights.length > 0 && (
                 <section className="bg-indigo-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500 rounded-full translate-y-1/2 -translate-x-1/2 opacity-20 blur-3xl"></div>
                    
                    <div className="relative">
                      <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                        <span className="p-1 bg-white/20 rounded-lg">🎥</span>
                        Your Month in 60 Seconds
                      </h3>
                      <p className="text-indigo-100/70 text-sm max-w-lg">Gemini synthesized your last 30 days of media into a core narrative. You've focused on personal growth and deep work, despite a mid-month burnout spike.</p>
                      
                      <div className="mt-8 grid grid-cols-3 gap-4">
                         <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                            <div className="text-2xl font-bold mb-1">24</div>
                            <div className="text-[10px] font-bold text-indigo-300 uppercase">Productive Hours</div>
                         </div>
                         <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                            <div className="text-2xl font-bold mb-1">12</div>
                            <div className="text-[10px] font-bold text-indigo-300 uppercase">Growth Wins</div>
                         </div>
                         <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                            <div className="text-2xl font-bold mb-1">82%</div>
                            <div className="text-[10px] font-bold text-indigo-300 uppercase">Self-Consistency</div>
                         </div>
                      </div>

                      <button className="mt-8 px-6 py-2 bg-white text-indigo-900 rounded-full font-bold text-sm hover:bg-indigo-50 transition-colors">
                        Play Netflix-style Recap
                      </button>
                    </div>
                 </section>
               )}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto py-8">
            <div className="mb-8 text-center">
               <h2 className="text-3xl font-bold text-gray-900">Conversational Analyst</h2>
               <p className="text-gray-500 mt-2">Query your life events as if you're talking to a wise mentor.</p>
            </div>
            <ChatInterface memories={memories} />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="p-4 rounded-2xl border border-gray-100 bg-white/50 text-sm text-gray-600 hover:border-indigo-200 cursor-pointer transition-colors">
                  "Show me patterns of when I'm most productive."
               </div>
               <div className="p-4 rounded-2xl border border-gray-100 bg-white/50 text-sm text-gray-600 hover:border-indigo-200 cursor-pointer transition-colors">
                  "Who in my life seems to give me the most energy?"
               </div>
               <div className="p-4 rounded-2xl border border-gray-100 bg-white/50 text-sm text-gray-600 hover:border-indigo-200 cursor-pointer transition-colors">
                  "What should I change about my schedule next week?"
               </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Privacy Banner */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
             </div>
             <p className="text-xs text-gray-500 leading-tight max-w-sm">
               Your data is processed only by Gemini and never shared publicly. You have full control over your memory vault.
             </p>
          </div>
          <div className="flex gap-6">
             <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-600 uppercase">Privacy Policy</a>
             <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-600 uppercase">Data Export</a>
             <a href="#" className="text-xs font-bold text-red-400 hover:text-red-600 uppercase" onClick={() => setMemories([])}>Wipe My Data</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
