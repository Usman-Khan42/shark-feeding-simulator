/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BiteParticle } from '../types';

interface BiteParticlesProps {
  particles: BiteParticle[];
}

export default function BiteParticles({ particles }: BiteParticlesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-15">
      {particles.map((p) => {
        const isBubble = p.type === 'bubbles';
        return (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none select-none"
            style={{
              left: 0,
              top: 0,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: isBubble ? 'transparent' : p.color,
              border: isBubble ? '1px solid rgba(255, 255, 255, 0.45)' : 'none',
              backgroundImage: isBubble ? 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.05) 70%)' : 'none',
              boxShadow: isBubble ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
              transform: `translate3d(${p.x - p.size / 2}px, ${p.y - p.size / 2}px, 0)`,
              opacity: p.life,
              filter: isBubble ? 'none' : 'blur(0.4px)',
            }}
          />
        );
      })}
    </div>
  );
}
