/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Layout, 
  Mic, 
  PlayCircle, 
  RotateCcw, 
  Video,
  ListTodo,
  FileEdit,
  History,
  TrendingUp,
  Settings,
  Circle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CURRICULUM } from './data/curriculum';
import { DayPlan, Task } from './types';

// --- Types for Persistence ---
interface CheckIn {
  date: string;
  day: number;
  completedTasks: string[];
  words: string[];
  confusion: string;
  isRecorded: boolean;
  accuracy: string;
}

export default function App() {
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'today' | 'curriculum' | 'history'>('today');
  const [checkIns, setCheckIns] = useState<Record<number, CheckIn>>({});

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('phonics_progress');
    if (saved) {
      try {
        setCheckIns(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load progress', e);
      }
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('phonics_progress', JSON.stringify(checkIns));
  }, [checkIns]);

  const selectedPlan = CURRICULUM.find(p => p.day === currentDay) || CURRICULUM[0];

  const toggleTask = (taskId: string) => {
    const current = checkIns[currentDay] || {
      date: new Date().toLocaleDateString(),
      day: currentDay,
      completedTasks: [],
      words: [],
      confusion: '',
      isRecorded: false,
      accuracy: ''
    };

    const newTasks = current.completedTasks.includes(taskId)
      ? current.completedTasks.filter(id => id !== taskId)
      : [...current.completedTasks, taskId];

    setCheckIns({
      ...checkIns,
      [currentDay]: { ...current, completedTasks: newTasks }
    });
  };

  const updateCheckIn = (data: Partial<CheckIn>) => {
    const current = checkIns[currentDay] || {
      date: new Date().toLocaleDateString(),
      day: currentDay,
      completedTasks: [],
      words: [],
      confusion: '',
      isRecorded: false,
      accuracy: ''
    };

    setCheckIns({
      ...checkIns,
      [currentDay]: { ...current, ...data }
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0f172a] text-slate-200 selection:bg-indigo-500/30 overflow-hidden">
      {/* Background Blobs */}
      <div className="blob-indigo" />
      <div className="blob-purple" />

      <div className="relative flex min-h-screen">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-white/10 bg-white/5 backdrop-blur-3xl p-6 flex flex-col gap-8 sticky top-0 h-screen z-10">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <BookOpen className="text-white size-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-gradient">Phonics Master</h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Adult Learning</p>
            </div>
          </div>

        <nav className="flex flex-col gap-2">
          <NavBtn 
            active={activeTab === 'today'} 
            onClick={() => setActiveTab('today')}
            icon={<Layout size={20} />}
            label="Today's Mission"
          />
          <NavBtn 
            active={activeTab === 'curriculum'} 
            onClick={() => setActiveTab('curriculum')}
            icon={<Calendar size={20} />}
            label="Learning Map"
          />
          <NavBtn 
            active={activeTab === 'history'} 
            onClick={() => setActiveTab('history')}
            icon={<History size={20} />}
            label="Progress History"
          />
        </nav>

        <div className="mt-auto space-y-4">
          <div className="p-4 rounded-3xl bg-indigo-600/40 border border-white/10 backdrop-blur-md shadow-xl shadow-indigo-500/10">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Progress</span>
              <span className="text-sm font-bold text-white">{Math.round((Object.keys(checkIns).length / 28) * 100)}%</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-400 transition-all duration-500 shadow-[0_0_10px_rgba(129,140,248,0.5)]" 
                style={{ width: `${(Object.keys(checkIns).length / 28) * 100}%` }}
              />
            </div>
          </div>
          <button className="flex items-center gap-2 text-slate-500 hover:text-slate-300 px-2 transition-colors">
            <Settings size={18} />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 max-w-6xl mx-auto w-full relative z-10 custom-scrollbar overflow-y-auto h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'today' && (
            <motion.div 
              key="today"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8 pb-12"
            >
              <header className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded-lg border border-indigo-500/20 uppercase tracking-widest">Week {selectedPlan.week}</span>
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Day {selectedPlan.day} of 28</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white tracking-tight">{selectedPlan.title}</h2>
                  <p className="text-slate-400 mt-1 max-w-lg">{selectedPlan.objective}</p>
                </div>
                <div className="flex gap-2">
                   <button 
                    onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
                    className="p-2 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    <ChevronRight className="rotate-180 text-slate-400" />
                  </button>
                  <button 
                    onClick={() => setCurrentDay(Math.min(28, currentDay + 1))}
                    className="p-2 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    <ChevronRight className="text-slate-400" />
                  </button>
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Video & Wordlist */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Video Player */}
                  <div className="glass-card overflow-hidden aspect-video bg-white/5 relative group">
                    {selectedPlan.videoUrl ? (
                      <iframe 
                        className="w-full h-full"
                        src={selectedPlan.videoUrl}
                        title={selectedPlan.videoTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                        <Video size={48} className="mb-4 opacity-20" />
                        <h3 className="font-bold text-slate-300">Review Day: No New Video</h3>
                        <p className="text-sm">Today is for consolidation. Check the word list below.</p>
                      </div>
                    )}
                  </div>

                  {/* Word List */}
                  <div className="glass-card p-8 bg-white/[0.02]">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <BookOpen size={20} />
                      </div>
                      <h3 className="font-bold text-xl text-white">Today's Word List</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedPlan.wordList.map((word, idx) => (
                        <div 
                          key={idx}
                          className="glass-surface p-4 text-center text-lg font-mono text-slate-200 border-white/5 hover:border-indigo-500/50 hover:bg-white/5 transition-all cursor-default"
                        >
                          {word}
                        </div>
                      ))}
                    </div>
                    {selectedPlan.focusNotes && (
                      <div className="mt-6 p-4 bg-indigo-500/10 border-l-4 border-indigo-400 rounded-r-xl text-sm text-indigo-200 backdrop-blur-sm">
                        <strong className="text-indigo-400 uppercase tracking-widest text-[10px]">Pro-Tip:</strong> {selectedPlan.focusNotes}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Routine & Check-in */}
                <div className="space-y-6">
                  {/* Routine Checklist */}
                  <div className="glass-card p-6 bg-white/[0.02]">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg flex items-center gap-2 text-white">
                        <ListTodo className="text-indigo-400" size={20} />
                        Daily Actions
                      </h3>
                      <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-full font-bold uppercase text-slate-400 border border-white/5">60 Min Target</span>
                    </div>
                    <div className="space-y-3">
                      {selectedPlan.tasks.map((task) => (
                        <button
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className={`w-full text-left p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                            checkIns[currentDay]?.completedTasks.includes(task.id)
                              ? 'bg-indigo-500/20 border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                              : 'bg-white/5 border-white/5 hover:border-white/10'
                          }`}
                        >
                          <div className={`mt-0.5 flex-shrink-0 ${
                            checkIns[currentDay]?.completedTasks.includes(task.id) 
                              ? 'text-indigo-400' : 'text-slate-600'
                          }`}>
                            {checkIns[currentDay]?.completedTasks.includes(task.id) ? (
                              <CheckCircle2 size={20} />
                            ) : (
                              <Circle size={20} />
                            )}
                          </div>
                          <div>
                            <p className={`text-sm font-bold leading-tight ${
                              checkIns[currentDay]?.completedTasks.includes(task.id) ? 'text-white' : 'text-slate-300'
                            }`}>{task.title}</p>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">{task.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reflection Box */}
                  <div className="glass-card p-6 space-y-4 bg-white/[0.02]">
                    <h3 className="font-bold text-lg flex items-center gap-2 mb-2 text-white">
                      <FileEdit className="text-indigo-400" size={20} />
                      Daily Check-in
                    </h3>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Words for today</label>
                      <textarea 
                        placeholder="Words you learned..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none h-20 placeholder:text-slate-600"
                        value={checkIns[currentDay]?.words.join(', ') || ''}
                        onChange={(e) => updateCheckIn({ words: e.target.value.split(',').map(s => s.trim()) })}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">I'm confused about...</label>
                      <input 
                        type="text"
                        placeholder="Points to review tomorrow..."
                        value={checkIns[currentDay]?.confusion || ''}
                        onChange={(e) => updateCheckIn({ confusion: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateCheckIn({ isRecorded: !checkIns[currentDay]?.isRecorded })}
                          className={`p-2.5 rounded-xl transition-all ${
                            checkIns[currentDay]?.isRecorded ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-slate-500'
                          }`}
                        >
                          <Mic size={18} />
                        </button>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Recorded?</span>
                      </div>
                      
                      <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
                        {['Low', 'Mid', 'High'].map((level) => (
                          <button
                            key={level}
                            onClick={() => updateCheckIn({ accuracy: level })}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                              checkIns[currentDay]?.accuracy === level 
                                ? 'bg-indigo-500 text-white shadow-lg' 
                                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>


                  {/* Monthly Goals Summary */}
                  <div className="p-6 bg-indigo-600 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-700" />
                    <h4 className="text-[10px] font-black uppercase text-indigo-200 tracking-[0.2em] mb-5">Target Outcomes (W4)</h4>
                    <ul className="space-y-4 text-[11px] font-bold">
                      <li className="flex items-center gap-3">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/50 flex items-center justify-center border border-white/20">
                           <CheckCircle2 size={12} className="text-white" />
                        </span>
                        看见单字母能说出音
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/50 flex items-center justify-center border border-white/20">
                           <CheckCircle2 size={12} className="text-white" />
                        </span>
                        稳定拼读 CVC 单词
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/50 flex items-center justify-center border border-white/20">
                           <CheckCircle2 size={12} className="text-white" />
                        </span>
                        处理常见 Digraphs
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/50 flex items-center justify-center border border-white/20">
                           <CheckCircle2 size={12} className="text-white" />
                        </span>
                        辨认长元音
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-indigo-500/50 flex items-center justify-center border border-white/20">
                           <CheckCircle2 size={12} className="text-white" />
                        </span>
                        修正常见口型 (th, v/w)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'curriculum' && (
            <motion.div 
              key="curriculum"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-12"
            >
          <header>
            <h2 className="text-3xl font-bold tracking-tight text-white line-clamp-1">Learning Roadmap</h2>
            <p className="text-slate-400 mt-2">All 28 days of your phonics transformation.</p>
          </header>

          <div className="space-y-16">
            {[1, 2, 3, 4].map(week => (
              <div key={week} className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-3 text-white">
                  <span className="bg-indigo-600 shadow-lg shadow-indigo-500/20 text-white h-9 w-9 rounded-xl flex items-center justify-center text-sm font-black">W{week}</span>
                  Week {week}: {week === 1 ? 'Foundations' : week === 2 ? 'Digraphs & Blends' : week === 3 ? 'Long Vowels' : 'Sentences & Fluency'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                  {CURRICULUM.filter(d => d.week === week).map(day => (
                    <button
                      key={day.day}
                      onClick={() => {
                        setCurrentDay(day.day);
                        setActiveTab('today');
                      }}
                      className={`p-5 rounded-[2rem] border text-left transition-all hover:scale-[1.03] active:scale-95 group relative ${
                        currentDay === day.day 
                          ? 'bg-indigo-600 border-indigo-400 text-white shadow-2xl shadow-indigo-500/30 ring-2 ring-white/20' 
                          : checkIns[day.day] 
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-slate-200 backdrop-blur-md' 
                            : 'bg-white/5 border-white/5 text-slate-500 backdrop-blur-sm'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-4">
                         <span className={`text-[10px] font-black uppercase tracking-widest ${currentDay === day.day ? 'text-indigo-200' : 'text-slate-500 group-hover:text-slate-300'}`}>Day {day.day}</span>
                         {checkIns[day.day] && (
                           <div className={`${currentDay === day.day ? 'text-white' : 'text-emerald-400'}`}>
                             <CheckCircle2 size={16} />
                           </div>
                         )}
                      </div>
                      <p className={`text-xs font-bold leading-tight line-clamp-2 ${currentDay === day.day ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>{day.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div 
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
          <header className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white">Your Milestone Hub</h2>
              <p className="text-slate-400 mt-2">Tracking consistency and accuracy across the month.</p>
            </div>
            <button 
              onClick={() => { if(confirm('Are you sure you want to clear all progress?')) setCheckIns({}); }}
              className="flex items-center gap-2 text-rose-400 hover:text-rose-300 text-[10px] font-black uppercase tracking-widest p-2 bg-rose-500/10 rounded-xl border border-rose-500/20 backdrop-blur-sm transition-all"
            >
              <RotateCcw size={14} />
              Reset All Progress
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard title="Days Active" value={Object.keys(checkIns).length} icon={<Calendar className="text-sky-400" />} />
            <StatsCard title="Peak Growth" value={(Object.values(checkIns) as CheckIn[]).filter(v => v.accuracy === 'High').length > 0 ? 'Advanced' : 'Stable'} icon={<TrendingUp className="text-indigo-400" />} />
            <StatsCard title="Session Recs" value={(Object.values(checkIns) as CheckIn[]).filter(v => v.isRecorded).length} icon={<Mic className="text-purple-400" />} />
          </div>

          <div className="glass-card overflow-hidden bg-white/[0.02]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 uppercase tracking-widest">
                  <th className="p-5 text-[10px] font-black text-slate-500">Day</th>
                  <th className="p-5 text-[10px] font-black text-slate-500">Curriculum Focus</th>
                  <th className="p-5 text-[10px] font-black text-slate-500 text-center">Status</th>
                  <th className="p-5 text-[10px] font-black text-slate-500">Learned Words</th>
                  <th className="p-5 text-[10px] font-black text-slate-500">Reflection</th>
                </tr>
              </thead>
              <tbody>
                {CURRICULUM.filter(d => checkIns[d.day]).reverse().map(day => (
                  <tr key={day.day} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                    <td className="p-5 text-sm font-black text-indigo-400">Day {day.day}</td>
                    <td className="p-5 text-sm font-medium text-slate-200">{day.title}</td>
                    <td className="p-5 text-center">
                      <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-[10px] font-black rounded-full border border-indigo-500/30">
                        {checkIns[day.day]?.completedTasks.length} / {day.tasks.length}
                      </span>
                    </td>
                    <td className="p-5 text-xs text-slate-400 max-w-xs">{checkIns[day.day]?.words.slice(0, 3).join(', ')}{checkIns[day.day]?.words.length > 3 ? '...' : ''}</td>
                    <td className="p-5 text-xs italic text-rose-400/80 max-w-[150px] truncate">{checkIns[day.day]?.confusion || 'None'}</td>
                  </tr>
                ))}
                {Object.keys(checkIns).length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-20 text-center text-slate-600 font-medium italic tracking-wide">No mission history found. Secure your first stripe today.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  </div>
);
}

// --- Helper Components ---

function NavBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-5 py-4 rounded-2xl font-bold transition-all relative group overflow-hidden ${
        active 
          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' 
          : 'text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent'
      }`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'scale-100 group-hover:scale-110'}`}>
        {icon}
      </div>
      <span className="text-sm tracking-wide">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-dot" 
          className="ml-auto w-1 h-5 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(129,140,248,0.8)]" 
        />
      )}
    </button>
  );
}

function StatsCard({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) {
  return (
    <div className="glass-card p-6 flex items-center gap-6 group hover:border-white/20 transition-all cursor-default">
      <div className="p-4 bg-white/5 rounded-[1.5rem] group-hover:bg-indigo-500/10 transition-colors shadow-inner">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{title}</p>
        <p className="text-2xl font-black text-white">{value}</p>
      </div>
    </div>
  );
}

