/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { SharkEntity, FeedTarget, AmbientBubble, BiteParticle, FloatingBadge, SharkType } from './types';
import OceanBackground from './components/OceanBackground';
import ControlPanel from './components/ControlPanel';
import Shark from './components/Shark';
import Target from './components/Target';
import BiteParticles from './components/BiteParticles';
import FloatingBadges from './components/FloatingBadge';
import AmbientBubbles from './components/AmbientBubbles';
import { SoundEffects } from './utils/sound';
import { ShieldAlert, Info, HelpCircle } from 'lucide-react';

const createInitialSharks = (): SharkEntity[] => [
  {
    id: 1,
    type: 'great_white',
    name: 'Brutus',
    x: 150,
    y: 250,
    vx: 1.8,
    vy: 0.1,
    angle: 0,
    size: 150,
    maxSpeed: 3.2,
    steerForce: 0.045,
    state: 'patrol',
    targetId: null,
    lungeTimer: 0,
    tailPhase: 0,
    tailSpeed: 1.0,
    color: {
      primary: '#475569', // Great grey
      secondary: '#64748b',
      belly: '#f1f5f9',
      gills: '#334155',
    }
  },
  {
    id: 2,
    type: 'hammerhead',
    name: 'Sledge',
    x: 850,
    y: 380,
    vx: -2.3,
    vy: -0.15,
    angle: 180,
    size: 130,
    maxSpeed: 3.8,
    steerForce: 0.075,
    state: 'patrol',
    targetId: null,
    lungeTimer: 0,
    tailPhase: 2.1,
    tailSpeed: 1.25,
    color: {
      primary: '#334155', // Charcoal hammerhead
      secondary: '#475569',
      belly: '#f8fafc',
      gills: '#1e293b',
    }
  },
  {
    id: 3,
    type: 'bull_shark',
    name: 'Chomp',
    x: 480,
    y: 490,
    vx: 1.4,
    vy: 0.25,
    angle: 0,
    size: 110,
    maxSpeed: 2.7,
    steerForce: 0.065,
    state: 'patrol',
    targetId: null,
    lungeTimer: 0,
    tailPhase: 4.8,
    tailSpeed: 0.9,
    color: {
      primary: '#5c5b59', // Robust sandy
      secondary: '#737373',
      belly: '#eeedea',
      gills: '#444444',
    }
  }
];

export default function App() {
  const [renderTrigger, setRenderTrigger] = useState(0);
  const [humansEaten, setHumansEaten] = useState(0);
  const [fishEaten, setFishEaten] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // High performance reference stores
  const sharksRef = useRef<SharkEntity[]>(createInitialSharks());
  const targetsRef = useRef<FeedTarget[]>([]);
  const bubblesRef = useRef<AmbientBubble[]>([]);
  const particlesRef = useRef<BiteParticle[]>([]);
  const badgesRef = useRef<FloatingBadge[]>([]);

  // Viewport limits & tracker
  const viewportRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(1000);
  const heightRef = useRef(600);

  // Active sync control loops
  const isPausedRef = useRef(isPaused);
  const soundEnabledRef = useRef(soundEnabled);
  const loopRef = useRef<number | null>(null);

  // Synchronize state and refs
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    SoundEffects.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Handle panel dimension sync wrapping
  useEffect(() => {
    if (!viewportRef.current) return;
    
    const updateDimensions = () => {
      widthRef.current = viewportRef.current?.clientWidth || 1000;
      heightRef.current = viewportRef.current?.clientHeight || 600;
    };
    
    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(viewportRef.current);
    
    // Preset starting bubble structures
    const width = widthRef.current;
    const height = heightRef.current;
    const startingBubbles: AmbientBubble[] = Array.from({ length: 30 }).map((_, i) => ({
      id: Math.random() + i,
      x: Math.random() * width,
      y: Math.random() * height,
      speed: Math.random() * 1.5 + 0.6,
      size: Math.random() * 8 + 3,
      driftX: Math.random() * 16 + 6,
      phase: Math.random() * 100,
    }));
    bubblesRef.current = startingBubbles;

    return () => {
      observer.disconnect();
    };
  }, []);

  // Main simulation tick logic
  useEffect(() => {
    const tickSimulation = () => {
      if (!isPausedRef.current) {
        const width = widthRef.current;
        const height = heightRef.current;
        const floor = height - 42;

        // 1. UPDATE BUBBLES
        bubblesRef.current = bubblesRef.current.map((b) => {
          b.y -= b.speed;
          b.phase += 0.02; // slow horizontal wavy wobble
          if (b.y < -20) {
            // Recyle to bottom
            b.y = height + Math.random() * 30 + 10;
            b.x = Math.random() * width;
          }
          return b;
        });

        // 2. UPDATE TARGETS (HUMANS & FISH)
        const updatedTargets: FeedTarget[] = [];
        targetsRef.current.forEach((t) => {
          if (t.isEaten) return;

          if (t.y < floor) {
            t.vy += t.gravity;
            t.x += t.vx + t.horizontalDrift;
            t.y += t.vy;
          } else {
            // Settles flat on floor
            t.y = floor;
            t.vy = 0;
            t.vx *= 0.93; // ocean friction
            t.opacity -= 0.0018; // dissolution
          }

          t.wigglePhase += t.wiggleSpeed;

          // Face vector alignment (Fish wiggles while heading, swimmers drop naturally)
          if (t.y < floor && t.type === 'fish') {
            const motionRad = Math.atan2(t.vy, t.vx);
            t.angle = (motionRad * 180) / Math.PI;
          }

          if (t.opacity > 0) {
            updatedTargets.push(t);
          }
        });
        targetsRef.current = updatedTargets;

        // 3. UPDATE SHARKS (INTELLIGENT NEAREST STEERING AI)
        sharksRef.current.forEach((shark) => {
          // Continuous tail wave phase (speeds up if chasing/lunging)
          const multiplier = shark.state === 'lunge' ? 2.5 : shark.state === 'chase' ? 1.6 : 1.0;
          shark.tailPhase += 0.12 * multiplier * shark.tailSpeed;

          let target: FeedTarget | null = null;

          // Maintain previous target if valid and uneaten
          if (shark.targetId !== null) {
            target = targetsRef.current.find((t) => t.id === shark.targetId && !t.isEaten) || null;
            if (!target) {
              shark.targetId = null;
              shark.state = 'patrol';
            }
          }

          // Search nearest prey if patrolling
          if (shark.targetId === null) {
            let limitDist = Infinity;
            let chosenTarget: FeedTarget | null = null;

            targetsRef.current.forEach((t) => {
              if (t.isEaten || t.y < -20) return; // avoid targets still above air line
              const dist = Math.hypot(t.x - shark.x, t.y - shark.y);
              if (dist < limitDist) {
                limitDist = dist;
                chosenTarget = t;
              }
            });

            if (chosenTarget) {
              shark.targetId = chosenTarget.id;
              shark.state = 'chase';
              target = chosenTarget;
            }
          }

          // AI Kinematics & States
          if (shark.state === 'chase' && target) {
            const dx = target.x - shark.x;
            const dy = target.y - shark.y;
            const distance = Math.hypot(dx, dy);

            // Turn into high speed direct strike lunge if within 130px
            if (distance < 135) {
              shark.state = 'lunge';
              shark.lungeX = target.x;
              shark.lungeY = target.y;
            }

            if (distance > 1) {
              // Steer desire vector
              const pursuitVelocity = shark.maxSpeed * 1.5;
              const desiredVx = (dx / distance) * pursuitVelocity;
              const desiredVy = (dy / distance) * pursuitVelocity;

              // Gentle physics steering interpolation
              shark.vx += (desiredVx - shark.vx) * shark.steerForce;
              shark.vy += (desiredVy - shark.vy) * shark.steerForce;
            }
          } else if (shark.state === 'lunge' && target) {
            // Speed attack lunge
            const dx = target.x - shark.x;
            const dy = target.y - shark.y;
            const distance = Math.hypot(dx, dy);

            // Eating reach (collision mouth radius)
            const biteReach = 36 * (shark.size / 130);
            if (distance < biteReach) {
              // BITE CONFIRMED!
              target.isEaten = true;
              SoundEffects.playMunchBite();

              // Update metrics
              if (target.type === 'human') {
                setHumansEaten((prev) => prev + 1);
                createFloatingBadge(target.x, target.y - 12, "+1 Eaten", "#38bdf8");
                createBiteParticles(target.x, target.y, 'human');
              } else {
                setFishEaten((prev) => prev + 1);
                createFloatingBadge(target.x, target.y - 12, "+1 Munch", "#2dd4bf");
                createBiteParticles(target.x, target.y, 'fish');
              }

              // Reset shark back to calm patrol
              shark.targetId = null;
              shark.state = 'patrol';
            } else {
              // High velocity final stretch sprint
              const attackSpeed = shark.maxSpeed * 2.4;
              const desiredVx = (dx / distance) * attackSpeed;
              const desiredVy = (dy / distance) * attackSpeed;

              shark.vx += (desiredVx - shark.vx) * 0.18;
              shark.vy += (desiredVy - shark.vy) * 0.18;
            }
          } else {
            // Patrol wander: slowly drift on horizontal axis, wave undulating vertically
            const wanderY = Math.sin(shark.tailPhase * 0.16) * 0.5;
            const driveDirection = shark.vx >= 0 ? 1 : -1;
            const cruiseSpeed = shark.maxSpeed * 0.6;

            const desiredVx = driveDirection * cruiseSpeed;
            const desiredVy = wanderY * 0.6;

            shark.vx += (desiredVx - shark.vx) * 0.035;
            shark.vy += (desiredVy - shark.vy) * 0.035;

            // Restrict vertical boundary bands (keep away from surface/seabed ceiling)
            const margin = 80;
            if (shark.y < margin) {
              shark.vy += 0.2;
            } else if (shark.y > height - margin - 20) {
              shark.vy -= 0.2;
            }
          }

          // Advance position coordinates
          shark.x += shark.vx;
          shark.y += shark.vy;

          // Sideways screen wraparound logic
          const boundsAllowance = shark.size * 0.8;
          if (shark.x < -boundsAllowance) {
            shark.x = width + boundsAllowance - 10;
          } else if (shark.x > width + boundsAllowance) {
            shark.x = -boundsAllowance + 10;
          }
        });

        // 4. UPDATE PARTICLES & FLOATING BADGES
        particlesRef.current = particlesRef.current
          .map((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.02; // slow particle gravity sink
            p.life -= 0.018; // decay
            return p;
          })
          .filter((p) => p.life > 0);

        badgesRef.current = badgesRef.current
          .map((b) => {
            b.y -= 0.8; // drift upward
            b.life -= 0.014; // fade
            return b;
          })
          .filter((b) => b.life > 0);
      }

      // Refresh frame trigger
      setRenderTrigger((t) => t + 1);
      loopRef.current = requestAnimationFrame(tickSimulation);
    };

    loopRef.current = requestAnimationFrame(tickSimulation);
    return () => {
      if (loopRef.current) cancelAnimationFrame(loopRef.current);
    };
  }, []);

  // Creation Utilities
  const createFloatingBadge = (x: number, y: number, text: string, color: string) => {
    badgesRef.current.push({
      id: Date.now() + Math.random(),
      x,
      y,
      text,
      color,
      life: 1.0,
    });
  };

  const createBiteParticles = (x: number, y: number, preyType: 'human' | 'fish') => {
    const count = preyType === 'human' ? 24 : 15;
    const newParticles: BiteParticle[] = [];

    for (let i = 0; i < count; i++) {
      const scatterAngle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 4.5 + 2.0;
      const diameter = Math.random() * 6 + 2.5;

      let particleColor = '';
      let kind: 'blood' | 'bubbles' | 'fish_scales' | 'human_clothes' = 'bubbles';
      const selectionRoll = Math.random();

      if (preyType === 'human') {
        if (selectionRoll < 0.45) {
          particleColor = '#f43f5e'; // vivid surgical red
          kind = 'blood';
        } else if (selectionRoll < 0.75) {
          particleColor = '#1e293b'; // wetsuit scraps
          kind = 'human_clothes';
        } else {
          particleColor = 'rgba(255,255,255,0.85)';
          kind = 'bubbles';
        }
      } else {
        if (selectionRoll < 0.5) {
          particleColor = '#ea580c'; // clownfish orange
          kind = 'fish_scales';
        } else if (selectionRoll < 0.8) {
          particleColor = '#facc15'; // yellow highlights
          kind = 'fish_scales';
        } else {
          particleColor = 'rgba(255,255,255,0.85)';
          kind = 'bubbles';
        }
      }

      newParticles.push({
        id: Date.now() + Math.random() + i,
        x,
        y,
        vx: Math.cos(scatterAngle) * velocity,
        vy: Math.sin(scatterAngle) * velocity - 0.3,
        size: diameter,
        color: particleColor,
        type: kind,
        life: 1.0,
        maxLife: 60,
      });
    }

    particlesRef.current = [...particlesRef.current, ...newParticles];
  };

  // Button triggers (Adds targets smoothly)
  const handleSpawnHumans = () => {
    if (isPaused) return;
    SoundEffects.playBlobSplash();
    const width = widthRef.current;
    
    // Create exactly 5 humans distributed horizontally near top
    const newHumans: FeedTarget[] = Array.from({ length: 5 }).map((_, i) => {
      const cellWidth = width / 5;
      const startX = cellWidth * i + Math.random() * (cellWidth - 40) + 20;
      return {
        id: Date.now() + Math.random() + i,
        type: 'human',
        x: startX,
        y: -40 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 1.2,
        vy: Math.random() * 0.4 + 1.2,
        angle: Math.random() * 15 - 7.5,
        wigglePhase: Math.random() * 100,
        wiggleSpeed: 0.05,
        isEaten: false,
        opacity: 1.0,
        gravity: 0.065, // stable gravitational sinking
        horizontalDrift: (Math.random() - 0.5) * 0.25,
      };
    });

    targetsRef.current = [...targetsRef.current, ...newHumans];
  };

  const handleSpawnFish = () => {
    if (isPaused) return;
    SoundEffects.playBlobSplash();
    const width = widthRef.current;

    // Create exactly 5 fish distributed horizontally near top
    const newFish: FeedTarget[] = Array.from({ length: 5 }).map((_, i) => {
      const cellWidth = width / 5;
      const startX = cellWidth * i + Math.random() * (cellWidth - 30) + 15;
      return {
        id: Date.now() + Math.random() + i,
        type: 'fish',
        x: startX,
        y: -30 - Math.random() * 30,
        vx: (Math.random() - 0.5) * 1.8,
        vy: Math.random() * 0.5 + 1.5,
        angle: Math.random() * 30 - 15,
        wigglePhase: Math.random() * 100,
        wiggleSpeed: 0.16, // faster wiggle speed
        isEaten: false,
        opacity: 1.0,
        gravity: 0.02, // drifts slowly
        horizontalDrift: (Math.random() - 0.5) * 0.5,
      };
    });

    targetsRef.current = [...targetsRef.current, ...newFish];
  };

  const handleReset = () => {
    sharksRef.current = createInitialSharks();
    targetsRef.current = [];
    particlesRef.current = [];
    badgesRef.current = [];
    setHumansEaten(0);
    setFishEaten(0);
  };

  return (
    <div className="min-h-screen bg-[#03101a] text-white flex flex-col p-4 md:p-8 justify-between gap-6 overflow-x-hidden font-sans">
      
      {/* Top Controller Panel Block */}
      <ControlPanel
        humansEaten={humansEaten}
        fishEaten={fishEaten}
        onSpawnHumans={handleSpawnHumans}
        onSpawnFish={handleSpawnFish}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onReset={handleReset}
        activeSharksCount={sharksRef.current.length}
        activeTargersCount={targetsRef.current.length}
      />

      {/* Main Simulation Viewport Stage Container */}
      <div 
        ref={viewportRef}
        id="ocean-viewport" 
        className="relative flex-1 w-full max-w-4xl mx-auto h-[480px] md:h-[550px] min-h-[400px] rounded-3xl overflow-hidden border border-white/15 shadow-3xl bg-[#051622] transition-all duration-300"
      >
        {/* Dynamic Wave, beam and gradient scenery background */}
        <OceanBackground />

        {/* Dynamic rising bubbles */}
        <AmbientBubbles bubbles={bubblesRef.current} />

        {/* Render Falling Swimmers & Fish */}
        {targetsRef.current.map((target) => (
          <Target key={target.id} target={target} />
        ))}

        {/* Render Fully Animated Species Sharks */}
        {sharksRef.current.map((shark) => (
          <Shark key={shark.id} shark={shark} isPaused={isPaused} />
        ))}

        {/* Blood, scaly splash particles overlay */}
        <BiteParticles particles={particlesRef.current} />

        {/* Drifting scores popups */}
        <FloatingBadges badges={badgesRef.current} />

        {/* Ambient Oceanic Grid Overlay Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-between px-6 font-mono text-[10px] text-sky-400/50 pointer-events-none select-none border-t border-white/5">
          <span>ABYSS FLOOR 780M</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            LIVE BIO-METRICS ONLINE
          </span>
        </div>
      </div>

      {/* Footer Info Box */}
      <div className="w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 bg-slate-900/20 rounded-2xl p-4 border border-white/5">
        <span className="flex items-center gap-1.5">
          <Info className="w-4 h-4 text-sky-400" />
          <span>Click <strong className="text-slate-300">"Spawn"</strong>. Sharks automatically detect, steer, and speed-lunge towards the closest target.</span>
        </span>
        <span className="text-slate-600">
          React 19 • Tailwind v4 • Framer GPU
        </span>
      </div>
    </div>
  );
}
