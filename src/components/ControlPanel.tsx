/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Volume2, VolumeX, Play, Pause, RefreshCw, Anchor, User, Fish } from 'lucide-react';

interface ControlPanelProps {
  humansEaten: number;
  fishEaten: number;
  onSpawnHumans: () => void;
  onSpawnFish: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReset: () => void;
  activeSharksCount: number;
  activeTargersCount: number;
}

export default function ControlPanel({
  humansEaten,
  fishEaten,
  onSpawnHumans,
  onSpawnFish,
  isPaused,
  onTogglePause,
  soundEnabled,
  onToggleSound,
  onReset,
  activeSharksCount,
  activeTargersCount,
}: ControlPanelProps) {
  // Format counter helpers (e.g. 042, 005)
  const formatCounter = (num: number): string => {
    return num < 10 ? `00${num}` : num < 100 ? `0${num}` : `${num}`;
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto z-40 select-none pb-4">
      {/* Header Grid matching top_bar look */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
        
        {/* Live Analytics Panel (Left side glass card) */}
        <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl w-full md:w-auto">
          <p className="text-[10px] uppercase tracking-[0.2em] text-teal-300 font-black mb-3">
            Live Telemetry
          </p>
          <div className="flex gap-10">
            <div className="flex flex-col">
              <span className="text-[11px] text-white/50 uppercase tracking-wider mb-1">
                Humans Eaten
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono text-white tracking-widest">
                  {formatCounter(humansEaten)}
                </span>
                <span className="text-[10px] text-red-400 font-bold font-mono">
                  +{humansEaten > 0 ? 'Optimal' : '0%'}
                </span>
              </div>
            </div>

            <div className="w-[1px] h-10 bg-white/10 self-center"></div>

            <div className="flex flex-col">
              <span className="text-[11px] text-white/50 uppercase tracking-wider mb-1">
                Fish Eaten
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono text-white tracking-widest">
                  {formatCounter(fishEaten)}
                </span>
                <span className="text-[10px] text-teal-400 font-bold font-mono uppercase tracking-tighter">
                  {fishEaten > 0 ? 'Active' : 'Standby'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Title branding (Right side custom style matching design) */}
        <div className="text-left md:text-right w-full md:w-auto">
          <h1 className="text-5xl font-extralight tracking-tighter leading-none text-white">
            SHARK <span className="font-black text-teal-400">SIM</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 mt-1">
            Tactical Feeding Interface v4.0
          </p>
        </div>

      </div>

      {/* Deployment & Control Panel Glass Structure */}
      <div className="bg-slate-950/45 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl transition-all duration-300">
        
        {/* Decorative divider header */}
        <div className="flex items-center gap-4 mb-6 w-full justify-center">
          <div className="w-16 h-[1px] bg-white/10"></div>
          <span className="text-[10px] tracking-[0.6em] text-white/30 uppercase font-bold">
            Deployment Controls
          </span>
          <div className="w-16 h-[1px] bg-white/10"></div>
        </div>

        {/* Spawner Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          
          {/* Humans Spawn Button */}
          <button
            onClick={onSpawnHumans}
            id="btn-spawn-humans"
            disabled={isPaused}
            className="group relative cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-transform duration-200 active:scale-98"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex flex-col items-center px-6 py-5 bg-gradient-to-br from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 rounded-2xl border border-white/20 shadow-2xl text-center">
              <span className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                <User className="w-4 h-4" /> Humans
              </span>
              <span className="text-[10px] text-blue-200 mt-1 uppercase tracking-tighter opacity-70">
                Add High-Calorie Targets (+5)
              </span>
            </div>
          </button>

          {/* Fish Spawn Button */}
          <button
            onClick={onSpawnFish}
            id="btn-spawn-fish"
            disabled={isPaused}
            className="group relative cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-transform duration-200 active:scale-98"
          >
            <div className="absolute inset-0 bg-teal-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex flex-col items-center px-6 py-5 bg-gradient-to-br from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 rounded-2xl border border-white/20 shadow-2xl text-center">
              <span className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                <Fish className="w-4 h-4" /> Fish
              </span>
              <span className="text-[10px] text-teal-100 mt-1 uppercase tracking-tighter opacity-70">
                Add Rapid Swarm Feed (+5)
              </span>
            </div>
          </button>

        </div>

        {/* Footer Indicators & Tactical Toggles */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-white/10 w-full">
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* SFX: Toggle state representation matching Immersive UI indicators */}
            <button
              onClick={onToggleSound}
              id="btn-toggle-sound-immersive"
              className="flex items-center gap-2 cursor-pointer group text-left"
            >
              <div className={`w-4-outer border rounded-full p-0.5 transition-colors duration-200 flex items-center ${
                soundEnabled ? 'border-teal-400/80 bg-teal-950/40' : 'border-white/20 bg-black/20'
              }`} style={{ width: '32px', height: '18px' }}>
                <div className={`w-3 h-3 rounded-full transition-transform duration-200 ${
                  soundEnabled ? 'translate-x-3.5 bg-teal-400' : 'translate-x-0 bg-white/40'
                }`} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold group-hover:text-white transition-colors">
                SFX: <strong className={soundEnabled ? 'text-teal-400' : 'text-slate-400/60'}>{soundEnabled ? 'ON' : 'MUTED'}</strong>
              </span>
            </button>

            {/* Simulation Active indicator */}
            <button
              onClick={onTogglePause}
              id="btn-toggle-pause-immersive"
              className="flex items-center gap-2 cursor-pointer group text-left"
            >
              <div className={`w-4-outer border rounded-full p-0.5 transition-colors duration-200 flex items-center ${
                !isPaused ? 'border-emerald-400/80 bg-emerald-950/40' : 'border-white/20 bg-black/20'
              }`} style={{ width: '32px', height: '18px' }}>
                <div className={`w-3 h-3 rounded-full transition-transform duration-200 ${
                  !isPaused ? 'translate-x-3.5 bg-emerald-400' : 'translate-x-0 bg-white/40'
                }`} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold group-hover:text-white transition-colors">
                SIMULATION: <strong className={!isPaused ? 'text-emerald-400' : 'text-amber-400'}>{!isPaused ? 'ACTIVE' : 'PAUSED'}</strong>
              </span>
            </button>
          </div>

          {/* Quick Stats & Master Reset action */}
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/40 tracking-wider">
              PATROLLING: <span className="text-white font-bold">{activeSharksCount} PREDATORS</span>
            </span>

            <button
              onClick={onReset}
              id="btn-reset-immersive"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 text-white/60 hover:text-rose-300 text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer"
              title="Reset simulation parameters"
            >
              <RefreshCw className="w-3 h-3" /> Reset Sim
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
