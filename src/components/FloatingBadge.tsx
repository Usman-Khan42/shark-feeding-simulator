/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FloatingBadge as FloatingBadgeType } from '../types';

interface FloatingBadgesProps {
  badges: FloatingBadgeType[];
}

export default function FloatingBadges({ badges }: FloatingBadgesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className="absolute font-sans font-extrabold text-sm md:text-base tracking-wider uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] pointer-events-none select-none transition-transform duration-75"
          style={{
            left: `${badge.x}px`,
            top: `${badge.y}px`,
            color: badge.color,
            opacity: badge.life,
            transform: `translate3d(-50%, -100%, 0) scale(${0.7 + badge.life * 0.4})`,
            transformOrigin: 'bottom center',
          }}
        >
          {badge.text}
        </div>
      ))}
    </div>
  );
}
