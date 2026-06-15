# Shark Feeding Simulator

An interactive, high-fidelity marine simulation that brings an underwater predator-prey ecosystem to life. Designed with realistic physics, steering behaviors, and a polished marine aesthetic.

## Features

- **Realistic Predator AI**: 
  - Dynamic steering behaviors (patrolling, chasing, and lunging).
  - Multiple shark species including the Great White, Hammerhead, and Bull Shark, each showcasing distinct dimensions, color profiles, and acceleration properties.
  - Custom tail-wagging rhythm synchronized with current swim speeds.
  
- **Interactive Prey Elements**: 
  - **Humans**: Sink with custom gravity, featuring flapping limbs and diving gadgets.
  - **Fish**: Swim dynamically with organic tail wiggles and rapid horizontal wave drifts.
  
- **Stunning Immersive Visuals**:
  - Deep ocean backgrounds with radial lighting, animated sunbeams, and ocean floor gradients.
  - Floating ambient bubbles rising continuously.
  - High-impact munching/bite animations, complete with color-matched scale particles and blood dispersion.
  
- **Pro-Grade Simulation Controls**:
  - Live numerical metrics overlay tracking "Humans Eaten" and "Fish Eaten".
  - Audio and Ocean Ambience toggle with realistic low-frequency rumbling and water splashes.
  - Full-screen simulation Pause/Resume button and real-time active parameter reset.

## Tech Stack & Architecture

- **Frontend**: React (Functional Hooks with optimized state updates)
- **Styling**: Tailwind CSS 
- **Icons**: Lucide React
- **Physics & Motion Rendering**: High-performance `requestAnimationFrame` loop maintaining smooth performance.
- **Sound System**: Web Audio API with dynamically-synthesized low frequency waves, water splashes, and biting crunches (no external static assets required).

---

Designed with precision geometry and responsive fluid layouts for sub-aquatic enthusiasts.
