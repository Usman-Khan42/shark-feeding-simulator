/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SharkEntity } from '../types';

interface SharkProps {
  shark: SharkEntity;
  isPaused: boolean;
  key?: any;
}

export default function Shark({ shark, isPaused }: SharkProps) {
  const { x, y, vx, vy, angle, size, type, state, tailPhase } = shark;

  // Calculate motion scale & angle tilting for realistic sideways navigation
  const isMovingRight = vx >= 0;
  const radAngle = Math.atan2(vy, Math.abs(vx));
  const tiltDegrees = (radAngle * 180) / Math.PI;

  // Scale and transformation for mirroring & sizing
  const scaleX = isMovingRight ? 1 : -1;
  const scaleY = 1;

  // Jaw opening angle if lunging
  const jawAngle = state === 'lunge' ? 18 : 3;

  return (
    <div
      id={`shark-${shark.id}`}
      className="absolute select-none pointer-events-none transition-shadow"
      style={{
        width: `${size * 1.5}px`,
        height: `${size * 0.75}px`,
        left: 0,
        top: 0,
        transform: `translate3d(${x - (size * 0.75)}px, ${y - (size * 0.375)}px, 0) scaleX(${scaleX}) scaleY(${scaleY}) rotate(${tiltDegrees}deg)`,
        transformOrigin: 'center center',
        zIndex: 20,
        filter: 'drop-shadow(0 12px 16px rgba(2, 6, 23, 0.45))',
      }}
    >
      <svg
        viewBox="0 0 160 80"
        className="w-full h-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Under-Water Glow Accent beneath Shark */}
        <ellipse cx="80" cy="72" rx="45" ry="6" fill="rgba(8, 47, 73, 0.25)" filter="blur(4px)" />

        {/* Dynamic Tail Group (Swings from pivot at x=55, y=40) */}
        <g
          transform={`rotate(${Math.sin(tailPhase) * (state === 'lunge' ? 18 : 10)}, 52, 40)`}
          className="transition-transform duration-75"
        >
          {state === 'lunge' && (
            // Turbo swim bubbles trail at tail tip
            <circle cx="10" cy="40" r="3" fill="rgba(255,255,255,0.4)" filter="blur(1px)">
              <animate attributeName="r" values="3;0" dur="0.4s" repeatCount="indefinite" />
              <animate attributeName="cx" values="10;-15" dur="0.4s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Tail Fin */}
          <path
            d="M 55,40 C 35,36 15,22 10,12 C 12,28 16,36 22,40 C 16,44 12,52 10,68 C 15,58 35,44 55,40 Z"
            fill={shark.color.primary}
          />
          {/* Tail Fin Highlights */}
          <path
            d="M 50,40 C 33,37 17,25 13,16 C 15,28 18,36 22,40"
            stroke={shark.color.secondary}
            strokeWidth="1"
            fill="none"
            opacity="0.4"
          />
        </g>

        {/* Dorsal Fin (Top Fin) */}
        <path
          d="M 75,34 C 70,22 55,2 48,0 C 58,12 68,22 79,29"
          fill={shark.color.primary}
        />
        <path
          d="M 73,32 C 68,22 56,5 50,3"
          stroke={shark.color.secondary}
          strokeWidth="1.2"
          fill="none"
          opacity="0.3"
        />

        {/* Pectoral Fin (Bottom/Side Fin) */}
        <path
          d="M 98,45 C 93,52 75,76 65,80 C 72,70 88,52 95,44"
          fill={shark.color.secondary}
        />

        {/* Main Shark Body & Head Species-Specific Groups */}
        <g>
          {type === 'great_white' && (
            <>
              {/* Great White Body */}
              <path
                d="M 52,40 C 65,34 85,28 115,28 C 135,28 145,34 150,40 C 145,46 135,52 115,52 C 85,52 65,46 52,40 Z"
                fill={shark.color.primary}
              />
              {/* White Belly */}
              <path
                d="M 68,44 C 82,45 105,48 118,50 C 130,50 142,47 148,41 C 142,44 130,46 115,46 C 85,46 68,44 68,44 Z"
                fill={shark.color.belly}
              />
            </>
          )}

          {type === 'hammerhead' && (
            <>
              {/* Hammerhead Body */}
              <path
                d="M 52,40 C 65,35 85,29 110,29 C 132,29 140,33 145,36 C 140,43 132,49 110,49 C 85,49 65,45 52,40 Z"
                fill={shark.color.primary}
              />
              {/* Hammerhead Head (Hammer protrusion) */}
              <path
                d="M 135,34 C 140,24 148,15 152,12 C 154,16 156,22 154,40 C 156,58 154,64 152,68 C 148,65 140,56 135,46 Z"
                fill={shark.color.primary}
              />
              {/* White Belly */}
              <path
                d="M 65,43 C 80,44 100,47 115,47 C 128,47 136,44 141,39 C 136,41 125,43 110,43 C 85,43 65,43 65,43 Z"
                fill={shark.color.belly}
              />
            </>
          )}

          {type === 'bull_shark' && (
            <>
              {/* Bull Shark (Thicker, more stout body) */}
              <path
                d="M 52,40 C 62,31 82,24 112,24 C 132,24 144,32 148,40 C 144,48 132,56 112,56 C 82,49 62,49 52,40 Z"
                fill={shark.color.primary}
              />
              {/* White Belly */}
              <path
                d="M 64,43 C 78,44 102,51 115,53 C 128,53 140,49 146,42 C 140,45 128,47 112,47 C 82,47 64,43 64,43 Z"
                fill={shark.color.belly}
              />
            </>
          )}

          {/* Gills (Dynamic spacing) */}
          <g opacity="0.6">
            <path d="M 74,35 Q 72,40 73,45" stroke={shark.color.gills} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M 78,35 Q 76,40 77,45" stroke={shark.color.gills} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M 82,36 Q 80,40 81,44" stroke={shark.color.gills} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>

          {/* Eye - Glowing angry predator eye */}
          <circle cx={type === 'hammerhead' ? 152 : 124} cy={type === 'hammerhead' ? 24 : 35} r="2.2" fill={state === 'lunge' ? '#ef4444' : '#e0f2fe'} />
          <circle cx={type === 'hammerhead' ? 152 : 124} cy={type === 'hammerhead' ? 24 : 35} r="1.0" fill={state === 'lunge' ? '#fef08a' : '#020617'} />

          {/* Dynamic Mouth and Teeth Group */}
          <g transform={`rotate(${jawAngle}, ${type === 'hammerhead' ? 138 : 122}, 43)`} className="transition-transform duration-150 origin-left">
            {/* Lower Jaw */}
            <path
              d="M 120,43 C 124,46 136,49 146,43 L 138,40 Z"
              fill={shark.color.belly}
            />
            {/* Razor Sharp teeth */}
            <polygon points="126,42 129,45 131,42 134,45 136,42 139,45 142,42" fill="#ffffff" />
            <polygon points="127,41 129,38 131,41 133,38 135,41 137,38 139,41" fill="#ffffff" />
          </g>
        </g>

        {/* Lateral Line highlight */}
        <path
          d="M 75,41 Q 110,38 130,40"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          fill="none"
        />

        {/* Speed trail for lunging action */}
        {state === 'lunge' && (
          <path
            d="M 40,30 L 10,25 M 35,40 L 0,40 M 40,50 L 12,55"
            stroke="rgba(186, 230, 253, 0.4)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        )}
      </svg>
    </div>
  );
}
