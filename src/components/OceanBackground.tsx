/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function OceanBackground() {
  return (
    <div 
      className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none"
      style={{
        background: 'radial-gradient(circle at 50% -20%, #1ba098 0%, #051622 70%)'
      }}
    >
      {/* Immersive Theme repeating geometric patterns and lighting overlays */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20" 
        style={{
          background: 'repeating-linear-gradient(45deg, transparent, transparent 150px, rgba(27, 160, 152, 0.08) 160px, rgba(27, 160, 152, 0.08) 170px)'
        }}
      />
      <div 
        className="absolute top-0 left-0 w-full h-full pointer-events-none" 
        style={{
          background: 'linear-gradient(to bottom, rgba(27, 160, 152, 0.15) 0%, transparent 40%, rgba(0,0,0,0.4) 100%)'
        }}
      />

      {/* Sunbeams / Underwater Light Rays */}
      <div className="absolute inset-0 opacity-45 mix-blend-overlay">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ray-grad-1" x1="0%" y1="0%" x2="40%" y2="100%">
              <stop offset="0%" stopColor="#81e6d9" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#319795" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#081b3b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ray-grad-2" x1="50%" y1="0%" x2="30%" y2="100%">
              <stop offset="0%" stopColor="#e6fffa" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#2c7a7b" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#040c1e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ray-grad-3" x1="100%" y1="0%" x2="60%" y2="100%">
              <stop offset="0%" stopColor="#b2f5ea" stopOpacity="0.3" />
              <stop offset="40%" stopColor="#234e52" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#040c1e" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Animating Ray 1 */}
          <polygon points="100,0 220,0 450,800 150,800" fill="url(#ray-grad-1)">
            <animateTransform
              attributeName="transform"
              type="translate"
              from="-50 0"
              to="50 0"
              dur="12s"
              repeatCount="indefinite"
              attributeType="XML"
              values="-40,0; 40,0; -40,0"
              keyTimes="0; 0.5; 1"
            />
          </polygon>

          {/* Animating Ray 2 */}
          <polygon points="350,0 480,0 750,800 500,800" fill="url(#ray-grad-2)">
            <animateTransform
              attributeName="transform"
              type="translate"
              from="-30 0"
              to="30 0"
              dur="16s"
              repeatCount="indefinite"
              attributeType="XML"
              values="30,0; -30,0; 30,0"
              keyTimes="0; 0.5; 1"
            />
          </polygon>

          {/* Animating Ray 3 */}
          <polygon points="700,0 850,0 1200,800 850,800" fill="url(#ray-grad-3)">
            <animateTransform
              attributeName="transform"
              type="translate"
              from="-60 0"
              to="60 0"
              dur="14s"
              repeatCount="indefinite"
              attributeType="XML"
              values="-60,0; 60,0; -60,0"
              keyTimes="0; 0.5; 1"
            />
          </polygon>

          {/* Extra wide ray for ambience */}
          <polygon points="0,0 1200,0 1600,800 400,800" fill="url(#ray-grad-1)" opacity="0.4" />
        </svg>
      </div>

      {/* Surface Wave Glow */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#14dae6]/25 to-transparent blur-md pointer-events-none" />

      {/* Waves ripples SVG on top */}
      <div className="absolute top-0 inset-x-0 h-10 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1440 74" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,32 C120,42.7 240,48 360,42.7 C480,37.3 600,21.3 720,26.7 C840,32 960,58.7 1080,53.3 C1200,48 1320,10.7 1440,21.3 L1440,0 L0,0 Z"
            fill="#e6fffa"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="
                M0,32 C120,42.7 240,48 360,42.7 C480,37.3 600,21.3 720,26.7 C840,32 960,58.7 1080,53.3 C1200,48 1320,10.7 1440,21.3 L1440,0 L0,0 Z;
                M0,21.3 C120,10.7 240,48 360,53.3 C480,58.7 600,32 720,26.7 C840,21.3 960,21.3 1080,42.7 C1200,64 1320,42.7 1440,32 L1440,0 L0,0 Z;
                M0,32 C120,42.7 240,48 360,42.7 C480,37.3 600,21.3 720,26.7 C840,32 960,58.7 1080,53.3 C1200,48 1320,10.7 1440,21.3 L1440,0 L0,0 Z
              "
            />
          </path>
        </svg>
      </div>

      {/* Floating Ambient Deep Sea Particles / Currents */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#020610] to-transparent pointer-events-none" />

      {/* Subtle ocean grid to emphasize depth */}
      <div className="absolute inset-0 border-t border-b border-sky-500/5 mix-blend-overlay" />
    </div>
  );
}
