import { useTaskAI } from './hooks/useTaskAI';
import { AvatarOrb } from './components/AvatarOrb';
import { ChatInterface } from './components/ChatInterface';
import { AvatarSelector } from './components/AvatarSelector';
import { DeviceControls, TaskDashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck, Zap, Info } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const {
    avatarId,
    setAvatarId,
    messages,
    sendMessage,
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    deviceState,
    isTyping,
    currentSentiment
  } = useTaskAI();

  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#050505] text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Immersive Background (Recipe 7) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_#1a1a2e_0%,_transparent_60%),_radial-gradient(circle_at_10%_80%,_#0a2e3a_0%,_transparent_50%)] opacity-80 blur-[80px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />
      </div>

      {/* Main Layout */}
      <main className="relative z-10 flex h-full w-full">
        {/* Left Sidebar: Avatar Selector */}
        <AvatarSelector selectedId={avatarId} onSelect={setAvatarId} />

        {/* Center: Avatar Orb & Quick Stats */}
        <div className="flex-1 flex flex-col items-center justify-center relative p-8">
          {/* Top Bar */}
          <div className="absolute top-8 left-8 right-8 flex items-center justify-between">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <h1 className="text-lg font-mono uppercase tracking-[0.2em] font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/40">
                  Task AI <span className="text-cyan-400">v2.5</span>
                </h1>
              </div>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest mt-1">
                Emotional Humanoid Companion • Neural Link Active
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-tighter">Current Sentiment</span>
                <span className="text-xs font-medium text-cyan-400 uppercase tracking-widest">{currentSentiment}</span>
              </div>
              <button 
                onClick={() => setShowInfo(!showInfo)}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Info className="w-5 h-5 text-white/60" />
              </button>
            </div>
          </div>

          {/* Central Orb */}
          <AvatarOrb sentiment={currentSentiment} isTyping={isTyping} />

          {/* Bottom Dashboard Overlay */}
          <div className="absolute bottom-8 left-8 right-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
            <DeviceControls deviceState={deviceState} />
            <TaskDashboard 
              tasks={tasks} 
              onAddTask={addTask} 
              onToggleTask={toggleTask} 
              onDeleteTask={deleteTask} 
            />
          </div>

          {/* Floating Particles/Elements */}
          <motion.div
            animate={{ y: [0, -10, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-1 h-1 bg-cyan-400 rounded-full blur-[1px]"
          />
          <motion.div
            animate={{ y: [0, 15, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
            className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-blue-500 rounded-full blur-[2px]"
          />
        </div>

        {/* Right Sidebar: Chat Interface */}
        <ChatInterface 
          messages={messages} 
          onSendMessage={sendMessage} 
          isTyping={isTyping} 
        />
      </main>

      {/* Info Overlay */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(10px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            onClick={() => setShowInfo(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/60"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl font-bold">Task AI Capabilities</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-widest">EQ Protocol</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Task AI analyzes your tone and urgency in real-time, adapting its personality to mirror your emotional state. It builds a persistent bond through contextual awareness.
                  </p>
                  <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-widest">Persona Engine</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Switch between Bhojpuri icons, Bollywood legends, or global heroes. Each avatar has unique linguistic styles and "vibe" parameters.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-widest">Execution Logic</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Control your environment with natural language. Try: "Turn off Wi-Fi" or "Set brightness to 50%".
                  </p>
                  <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-widest">Morning Briefing</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Say "Wake up" or "Give me a briefing" to hear a spoken-word summary of your day, weather, and top priorities.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setShowInfo(false)}
                className="mt-8 w-full py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium"
              >
                Dismiss
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global CSS Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes pulse-soft {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.6; }
        }
        
        .animate-pulse-soft {
          animation: pulse-soft 3s infinite ease-in-out;
        }
      `}} />
    </div>
  );
}

