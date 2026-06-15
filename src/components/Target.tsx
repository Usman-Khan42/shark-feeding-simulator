/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FeedTarget } from '../types';

interface TargetProps {
  target: FeedTarget;
  key?: any;
}

export default function Target({ target }: TargetProps) {
  const { x, y, type, angle, wigglePhase, opacity } = target;

  if (type === 'fish') {
    // Fish is oriented horizontally. It tilts and wiggles its body.
    const wiggleAngle = Math.sin(wigglePhase) * 15;
    
    return (
      <div
        id={`target-${target.id}`}
        className="absolute select-none pointer-events-none"
        style={{
          width: '36px',
          height: '24px',
          left: 0,
          top: 0,
          transform: `translate3d(${x - 18}px, ${y - 12}px, 0) rotate(${angle + wiggleAngle}deg)`,
          opacity: opacity,
          transition: 'opacity 0.2s ease',
          zIndex: 10,
          filter: 'drop-shadow(0 4px 6px rgba(2, 6, 23, 0.3))',
        }}
      >
        <svg
          viewBox="0 0 40 24"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Fish Body (tropical orange / clownfish theme) */}
          <path
            d="M 12,12 C 16,6 26,4 34,12 C 26,20 16,18 12,12 Z"
            fill="#f97316" // Orange
          />
          {/* Fish stripes */}
          <path
            d="M 21,7 C 22,10 22,14 21,17"
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M 27,6 C 28,10 28,14 27,18"
            stroke="#ffffff"
            strokeWidth="2"
            fill="none"
          />
          {/* Fish Tail (Wiggles centered from x=12) */}
          <g transform={`rotate(${wiggleAngle * 0.8}, 12, 12)`}>
            <path
              d="M 12,12 C 6,8 3,4 1,5 C 2,10 2,14 1,19 C 3,20 6,16 12,12 Z"
              fill="#ef4444" // Deep Red
            />
            <path
              d="M 8,11 L 3,8"
              stroke="#ea580c"
              strokeWidth="1"
            />
          </g>
          {/* Dorsal Fin */}
          <path
            d="M 22,6 C 26,2 30,2 31,5"
            fill="#f97316"
            stroke="#ef4444"
            strokeWidth="1"
          />
          {/* Eye */}
          <circle cx="30" cy="10" r="1.5" fill="#ffffff" />
          <circle cx="30.5" cy="10" r="0.8" fill="#1e293b" />
          {/* Ventral Fin */}
          <path
            d="M 18,16 C 20,21 23,21 24,17"
            fill="#ef4444"
          />
        </svg>
      </div>
    );
  } else {
    // Human character: is oriented vertically. Swims/flops layout.
    // Wobble represents floating/swinging limbs.
    const legWiggle = Math.sin(wigglePhase) * 12;
    const armWiggle = Math.cos(wigglePhase) * 15;

    return (
      <div
        id={`target-${target.id}`}
        className="absolute select-none pointer-events-none"
        style={{
          width: '52px',
          height: '64px',
          left: 0,
          top: 0,
          transform: `translate3d(${x - 26}px, ${y - 32}px, 0) rotate(${angle}deg)`,
          opacity: opacity,
          transition: 'opacity 0.2s ease',
          zIndex: 10,
          filter: 'drop-shadow(0 6px 10px rgba(2, 6, 23, 0.35))',
        }}
      >
        <svg
          viewBox="0 0 60 80"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Swimmer/Diver figure */}
          
          {/* Flapping Arms */}
          <path
            d={`M 22,30 C 15,31 8,24 4,22 C 3,25 6,32 12,34 M 38,30 C 45,31 52,24 56,22 C 57,25 54,32 48,34`}
            fill="#ea580c" // Orange lifejacket / swimsuit cuffs
            transform={`rotate(${armWiggle}, 30, 28)`}
          />

          {/* Diver Oxygen Tank on Back */}
          <rect x="23" y="22" width="14" height="22" rx="4" fill="#64748b" stroke="#475569" strokeWidth="1" />
          <rect x="27" y="19" width="6" height="3" fill="#cbd5e1" />

          {/* Torso/Wetsuit (Stylized yellow/black wetsuit) */}
          <path
            d="M 20,24 C 20,18 40,18 40,24 L 38,48 C 38,51 22,51 22,48 Z"
            fill="#1e293b" // Charcoal / Black wetsuit
          />
          {/* Bright Rashguard stripe */}
          <path
            d="M 30,20 L 30,48"
            stroke="#facc15" // Yellow Stripe
            strokeWidth="3"
          />

          {/* Flapping Legs (Wiggle on hips) */}
          <g transform={`rotate(${legWiggle}, 25, 48)`}>
            <path
              d="M 21,48 L 16,68 C 15,70 11,73 8,72 L 11,75 C 15,76 19,72 21,68 L 26,48 Z"
              fill="#1e293b"
            />
            {/* Swim Fin */}
            <path d="M 8,72 L 4,78 L 12,77 Z" fill="#ef4444" />
          </g>
          
          <g transform={`rotate(${-legWiggle}, 35, 48)`}>
            <path
              d="M 39,48 L 44,68 C 45,70 49,73 52,72 L 49,75 C 45,76 41,72 39,68 L 34,48 Z"
              fill="#1e293b"
            />
            {/* Swim Fin */}
            <path d="M 52,72 L 56,78 L 48,77 Z" fill="#ef4444" />
          </g>

          {/* Head & Diving Mask */}
          <circle cx="30" cy="13" r="7.5" fill="#ffedd5" /> {/* Skin */}
          {/* Hair / Hood */}
          <path d="M 22.5,13 C 22.5,5 37.5,5 37.5,13 C 37.5,9 22.5,9 22.5,13 Z" fill="#0f172a" />
          {/* Mask */}
          <rect x="25" y="10" width="10" height="5" rx="1.5" fill="#38bdf8" stroke="#1e293b" strokeWidth="1" />
          {/* Snorkel tube */}
          <path d="M 35,12 L 38,12 L 38,4" stroke="#facc15" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
}
