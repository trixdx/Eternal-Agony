
import React from 'react';
import { CharacterId } from '../types';

interface Props {
  id: CharacterId;
  className?: string;
}

const CharacterIcon: React.FC<Props> = ({ id, className = "w-16 h-16" }) => {
  const getIcon = () => {
    switch (id) {
      case CharacterId.LUAN:
        return (
          <svg viewBox="0 0 100 100" className="stroke-zinc-400 fill-none stroke-[2]">
            {/* Shattered Sword / Shard - Floating parts */}
            <g className="animate-float-subtle">
                <path d="M50 90 L50 30" className="stroke-zinc-300" />
                <path d="M50 30 L35 15 L50 5 L65 15 L50 30" className="stroke-white fill-white/10" />
            </g>
            <g className="animate-pulse-soft" style={{ animationDuration: '3s' }}>
                <path d="M48 50 L55 45 M45 60 L52 58" className="animate-glitch stroke-agony-red opacity-80" />
            </g>
            <circle cx="50" cy="50" r="42" className="stroke-zinc-800 stroke-[1] animate-spin-slow" style={{ animationDuration: '20s' }} strokeDasharray="10 10" />
            <circle cx="50" cy="50" r="38" className="stroke-zinc-800 stroke-[0.5] animate-spin-slow" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
          </svg>
        );
      case CharacterId.CYLENE:
        return (
          <svg viewBox="0 0 100 100" className="stroke-zinc-400 fill-none stroke-[2]">
            {/* Crescent / Mystery - Rotating moon */}
            <g className="origin-center animate-spin-slow" style={{ animationDuration: '30s' }}>
               <path d="M40 10 A 35 35 0 1 0 40 90 A 25 25 0 1 1 40 10" className="fill-zinc-900 stroke-zinc-300 shadow-glow" />
            </g>
            <g className="animate-pulse">
                <circle cx="65" cy="40" r="3" className="fill-resonance-gold/80 filter blur-[1px]" />
                <circle cx="65" cy="40" r="1.5" className="fill-white" />
            </g>
            <circle cx="75" cy="60" r="1.5" className="fill-zinc-400 animate-float" style={{ animationDelay: '1s' }} />
            <path d="M20 20 Q 50 50 80 20" className="stroke-purple-900/30 fill-none" />
          </svg>
        );
      case CharacterId.MIEWI:
        return (
          <svg viewBox="0 0 100 100" className="stroke-resonance-gold fill-none stroke-[1.5]">
            {/* The Observer / Eye / Void - Complex rotation */}
            <circle cx="50" cy="50" r="8" className="fill-resonance-gold animate-pulse shadow-[0_0_15px_rgba(212,175,55,0.8)]" />
            <circle cx="50" cy="50" r="22" className="stroke-zinc-500 animate-spin-slow" strokeDasharray="20 10" style={{ animationDuration: '8s' }} />
            <circle cx="50" cy="50" r="30" className="stroke-zinc-600 animate-spin-slow" strokeDasharray="5 5" style={{ animationDirection: 'reverse', animationDuration: '12s' }} />
            <circle cx="50" cy="50" r="42" className="stroke-zinc-800 opacity-60" />
            
            {/* Crosshairs */}
            <g className="animate-spin-slow" style={{ animationDuration: '60s' }}>
                <path d="M50 5 L50 15 M50 85 L50 95 M5 50 L15 50 M85 50 L95 50" className="stroke-white/50" />
            </g>
          </svg>
        );
      case CharacterId.HUGO:
        return (
          <svg viewBox="0 0 100 100" className="fill-none stroke-[2]">
            {/* Sealed Power / Runic Containment */}
            {/* Outer Binding Ring */}
            <circle cx="50" cy="50" r="40" className="stroke-zinc-600 stroke-[4] opacity-30" />
            <circle cx="50" cy="50" r="40" className="stroke-zinc-500 stroke-[2] animate-spin-slow" strokeDasharray="20 20" style={{ animationDuration: '10s' }} />
            
            {/* The Core Container */}
            <rect x="30" y="30" width="40" height="40" rx="4" className="fill-zinc-900 stroke-zinc-400" />
            
            {/* Cracks showing instability */}
            <path d="M35 35 L45 45 M65 35 L55 45 M35 65 L45 55 M65 65 L55 55" className="stroke-zinc-700 stroke-[1]" />

            {/* The Unstable Heart */}
            <g className="animate-pulse" style={{ animationDuration: '1.5s' }}>
                <circle cx="50" cy="50" r="8" className="fill-agony-red stroke-none blur-[1px]" />
                <path d="M50 25 L50 75 M25 50 L75 50" className="stroke-agony-red stroke-[1] opacity-50" />
                <circle cx="50" cy="50" r="12" className="stroke-agony-red stroke-[1]" strokeDasharray="4 2" />
            </g>
          </svg>
        );
      case CharacterId.ORIE:
        return (
          <svg viewBox="0 0 100 100" className="stroke-zinc-400 fill-none stroke-[1]">
            {/* Web / Strings - Connecting nodes */}
            <g className="animate-pulse-soft">
                <line x1="50" y1="50" x2="20" y2="30" className="stroke-zinc-600" />
                <line x1="50" y1="50" x2="80" y2="30" className="stroke-zinc-600" />
                <line x1="50" y1="50" x2="50" y2="80" className="stroke-zinc-600" />
            </g>
            
            <circle cx="50" cy="50" r="4" className="fill-white animate-ping opacity-20" />
            <circle cx="50" cy="50" r="4" className="fill-zinc-200" />

            <circle cx="20" cy="30" r="3" className="fill-zinc-600 animate-float-subtle" style={{ animationDelay: '0s' }} />
            <circle cx="80" cy="30" r="3" className="fill-zinc-600 animate-float-subtle" style={{ animationDelay: '1s' }} />
            <circle cx="50" cy="80" r="3" className="fill-zinc-600 animate-float-subtle" style={{ animationDelay: '2s' }} />
            
            <path d="M20 30 L80 30 L50 80 Z" className="stroke-zinc-800 stroke-[0.5]" />
          </svg>
        );
      case CharacterId.NEIRO:
        return (
          <svg viewBox="0 0 100 100" className="stroke-zinc-400 fill-none stroke-[2]">
            {/* Balance / Scales - Tilting */}
            <line x1="50" y1="10" x2="50" y2="90" className="stroke-zinc-700" />
            <g className="origin-center animate-tilt" style={{ transformBox: 'fill-box', transformOrigin: '50% 30px' }}>
                <line x1="20" y1="30" x2="80" y2="30" className="stroke-zinc-300" />
                <line x1="20" y1="30" x2="20" y2="45" className="stroke-zinc-500 stroke-[1]" />
                <line x1="80" y1="30" x2="80" y2="45" className="stroke-zinc-500 stroke-[1]" />
                
                <path d="M10 45 Q 20 65 30 45 Z" className="fill-zinc-800 stroke-zinc-400" />
                <path d="M70 45 Q 80 65 90 45 Z" className="fill-zinc-800 stroke-zinc-400" />
            </g>
            <circle cx="50" cy="15" r="2" className="fill-resonance-gold" />
          </svg>
        );
      case CharacterId.AL_FION:
        return (
          <svg viewBox="0 0 100 100" className="fill-none">
            {/* Sacred Geometry / Crystalline Order */}
            <g className="origin-center animate-spin-slow" style={{ animationDuration: '40s' }}>
                <path d="M50 10 L85 80 L15 80 Z" className="stroke-resonance-gold stroke-[0.5] opacity-60" />
                <path d="M50 90 L85 20 L15 20 Z" className="stroke-resonance-gold stroke-[0.5] opacity-60" />
            </g>
            
            <g className="origin-center animate-spin-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }}>
                <rect x="35" y="35" width="30" height="30" className="stroke-white/80 stroke-[1] rotate-45" />
            </g>

            {/* The Singularity */}
            <circle cx="50" cy="50" r="4" className="fill-white animate-pulse" />
            <circle cx="50" cy="50" r="20" className="stroke-resonance-gold stroke-[0.2] animate-ping" style={{ animationDuration: '3s' }} />
            
            {/* Rays of absolute law */}
            <g className="animate-pulse" style={{ animationDuration: '4s' }}>
                <line x1="50" y1="0" x2="50" y2="100" className="stroke-resonance-gold/20 stroke-[1]" />
                <line x1="0" y1="50" x2="100" y2="50" className="stroke-resonance-gold/20 stroke-[1]" />
            </g>
          </svg>
        );
      case CharacterId.OM_GRAUNN:
        return (
          <svg viewBox="0 0 100 100" className="fill-none">
             {/* Dissonance / Chaos - Glitching */}
             <g className="animate-glitch">
                 <path d="M20 20 Q 50 50 80 20 T 50 80" className="stroke-agony-red stroke-[2]" />
                 <path d="M22 22 Q 52 52 82 22 T 52 82" className="stroke-blue-500 stroke-[1] opacity-50" />
             </g>
             <path d="M10 50 L90 50" className="stroke-black stroke-[4] opacity-50" />
             <rect x="30" y="30" width="40" height="40" className="stroke-agony-red stroke-[1] animate-spin-slow" style={{ animationDuration: '3s' }} />
             <path d="M0 0 L100 100 M100 0 L0 100" className="stroke-white/10" />
          </svg>
        );
      default:
        return <div className="w-full h-full bg-zinc-800 rounded-full opacity-20 animate-pulse" />;
    }
  };

  return (
    <div className={`${className} drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]`}>
      {getIcon()}
    </div>
  );
};

export default CharacterIcon;
