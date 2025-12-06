'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Network, Save, Lock, Zap } from 'lucide-react';

const INTEGRATION_LIST = [
  'Google Calendar',
  'Google Drive',
  'Gmail',
  'Notion',
  'Slack',
  'Discord',
  'GitHub',
  'AWS S3',
  'Stripe',
  'Gemini 3 Pro',
  'Stability AI',
  'ElevenLabs',
  'Jira',
  'Twitter (X)',
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState<'core' | 'neural' | 'dev'>('neural');
  const [logs, setLogs] = useState<string[]>([
    '> System initialized...',
    '> AES-256 Encryption Active',
  ]);

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev.slice(-4), `> ${msg}`]);
  };

  const handleSave = (tool: string) => {
    addLog(`Encrypting credentials for ${tool}...`);
    setTimeout(() => addLog(`Integration ${tool} [SYNCED]`), 800);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-cyan-500 font-mono p-8 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex justify-between items-center mb-12 border-b border-cyan-900/50 pb-4">
          <h1 className="text-3xl font-bold tracking-tighter flex items-center gap-3">
            <Zap className="w-8 h-8 text-cyan-400" />
            HYPERHUMAN <span className="text-cyan-800">::</span> CONTROL
          </h1>
          <div className="flex gap-4">
            {['core', 'neural', 'dev'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2 border ${
                  activeTab === tab
                    ? 'bg-cyan-900/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                    : 'border-cyan-900/30 text-cyan-700 hover:text-cyan-500'
                } uppercase tracking-widest text-sm transition-all`}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Interface */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === 'neural' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                >
                  {INTEGRATION_LIST.map((tool) => (
                    <div
                      key={tool}
                      className="group bg-[#0f1522] border border-cyan-900/30 p-4 hover:border-cyan-500/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                          <Network className="w-4 h-4 text-cyan-600 group-hover:text-cyan-400" />
                          <span className="text-sm font-bold text-gray-300">{tool}</span>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                      </div>
                      <div className="space-y-3">
                        <div className="relative">
                          <input
                            type="password"
                            placeholder="API_KEY_SECURE"
                            className="w-full bg-black/40 border border-cyan-900/30 text-xs p-2 text-cyan-300 focus:outline-none focus:border-cyan-500 transition-all placeholder-cyan-900/50"
                          />
                          <Lock className="w-3 h-3 absolute right-2 top-2.5 text-cyan-800" />
                        </div>
                        <button
                          onClick={() => handleSave(tool)}
                          className="w-full py-1.5 text-xs bg-cyan-900/10 border border-cyan-800 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all uppercase flex items-center justify-center gap-2"
                        >
                          <Save className="w-3 h-3" /> Initialize Protocol
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Terminal / Status Sidepanel */}
          <div className="bg-[#05080f] border border-cyan-900/50 p-4 font-mono text-xs h-fit sticky top-8">
            <div className="flex items-center gap-2 mb-4 text-cyan-600 border-b border-cyan-900/30 pb-2">
              <Terminal className="w-4 h-4" />
              SYSTEM_LOG
            </div>
            <div className="space-y-2 h-[400px] overflow-y-auto text-cyan-400/80">
              {logs.map((log, i) => (
                <div key={i} className="animate-pulse">
                  {log}
                </div>
              ))}
              <div className="h-4 w-2 bg-cyan-500 animate-blink mt-2" />
            </div>

            <div className="mt-8 pt-4 border-t border-cyan-900/30">
              <button className="w-full py-3 bg-red-900/10 border border-red-900/50 text-red-400 hover:bg-red-500/20 hover:text-red-200 transition-all uppercase tracking-widest text-xs font-bold">
                System Override
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
