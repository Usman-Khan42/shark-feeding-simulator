/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SharkType = 'great_white' | 'hammerhead' | 'bull_shark';

export interface SharkEntity {
  id: number;
  type: SharkType;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  size: number; // width factor
  maxSpeed: number;
  steerForce: number;
  state: 'patrol' | 'chase' | 'lunge';
  targetId: number | null;
  lungeTimer: number; // updates when lunging to bite
  lungeX?: number; // target x where it is lunging
  lungeY?: number; // target y where it is lunging
  tailPhase: number; // angle phase for tail wagging (cycles smoothly)
  tailSpeed: number; // speed multiplier of visual wagging
  color: {
    primary: string;
    secondary: string;
    belly: string;
    gills: string;
  };
}

export type FeedType = 'human' | 'fish';

export interface FeedTarget {
  id: number;
  type: FeedType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  wigglePhase: number;
  wiggleSpeed: number;
  isEaten: boolean;
  opacity: number; // for transition effects
  gravity: number; // gravity multiplier
  horizontalDrift: number; // current wave drift
}

export interface AmbientBubble {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  driftX: number;
  phase: number;
}

export type ParticleType = 'blood' | 'bubbles' | 'fish_scales' | 'human_clothes';

export interface BiteParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: ParticleType;
  life: number;     // 1.0 down to 0.0
  maxLife: number;  // in update ticks or ms
}

export interface FloatingBadge {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number; // 1.0 down to 0.0
}
