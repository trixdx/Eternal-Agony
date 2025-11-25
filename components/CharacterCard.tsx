
import React from 'react';
import { CharacterState, Language } from '../types';
import { CHARACTER_TRANSLATIONS } from '../constants';

interface Props {
  character: CharacterState;
  isActive: boolean;
  language: Language;
}

const CharacterCard: React.FC<Props> = ({ character, isActive, language }) => {
  const translation = CHARACTER_TRANSLATIONS[character.id]?.[language] || { 
    name: character.name, 
    description: character.description 
  };

  return (
    <div className={`
      flex items-center justify-end gap-3 px-6 py-3 rounded-full transition-all duration-500
      ${isActive ? 'bg-black/60 border border-zinc-700 backdrop-blur-md' : 'bg-transparent border border-transparent'}
    `}>
      <span className={`
        font-serif tracking-[0.2em] uppercase text-sm transition-colors duration-300
        ${isActive 
          ? 'text-zinc-100 font-bold' 
          : 'text-zinc-500'}
      `}>
        {translation.name}
      </span>
      
      {/* Active Dot */}
      <div className={`
        w-2 h-2 rounded-full transition-all duration-300
        ${isActive ? 'bg-resonance-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]' : 'bg-zinc-800'}
      `} />
    </div>
  );
};

export default CharacterCard;
