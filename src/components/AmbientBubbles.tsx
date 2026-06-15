/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AmbientBubble } from '../types';

interface AmbientBubblesProps {
  bubbles: AmbientBubble[];
}

export default function AmbientBubbles({ bubbles }: AmbientBubblesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-5">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full border border-white/20 select-none pointer-events-none"
          style={{
            left: 0,
            top: 0,
            width: `${b.size}px`,
            height: `${b.size}px`,
            backgroundImage: 'radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.02) 60%)',
            boxShadow: 'inset -2px -2px 4px rgba(2, 6, 23, 0.1), 0 2px 4px rgba(0,0,0,0.05)',
            transform: `translate3d(${b.x + Math.sin(b.phase) * b.driftX}px, ${b.y}px, 0)`,
            opacity: 0.35 + (b.size / 15) * 0.45, // larger equals clearer
          }}
        />
      ))}
    </div>
  );
}
