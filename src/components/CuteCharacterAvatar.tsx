import React from 'react';
import { motion } from 'motion/react';
import { CharacterId } from '../types';
import nightOwlExplorerImg from '../assets/images/night_owl_explorer.png';
import epidemicTaxHeroImg from '../assets/images/regenerated_image_1785766367768.png';
import taxOmbudsmanAvatarImg from '../assets/images/regenerated_image_1785767348098.png';
import shovelSuperheroImg from '../assets/images/shovel_superhero_1785681303845.jpg';

interface Props {
  characterId: CharacterId;
  size?: number; // px
  expression?: 'happy' | 'thinking' | 'victory' | 'wink';
  isAnimated?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const CuteCharacterAvatar: React.FC<Props> = ({
  characterId,
  size = 96,
  expression = 'happy',
  isAnimated = true,
  className = '',
  onClick,
}) => {
  const containerVariants = {
    idle: {
      y: isAnimated ? [0, -4, 0] : 0,
      transition: {
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      animate="idle"
      onClick={onClick}
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {characterId === 'rabbit' && (
        <div className="w-full h-full rounded-full overflow-hidden border-3 border-[#2D3436] bg-amber-100 shadow-md flex items-center justify-center relative">
          <img
            src={nightOwlExplorerImg}
            alt="暗光鳥探險家 夜行守護"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform"
          />
        </div>
      )}

      {characterId === 'bear' && (
        <div className="w-full h-full rounded-full overflow-hidden border-3 border-[#ea580c] bg-amber-950 shadow-md flex items-center justify-center relative">
          <img
            src={shovelSuperheroImg}
            alt="鏟子超人"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform"
          />
        </div>
      )}

      {characterId === 'dog' && (
        <div className="w-full h-full rounded-full overflow-hidden border-3 border-[#0284c7] bg-sky-950 shadow-md flex items-center justify-center relative">
          <img
            src={taxOmbudsmanAvatarImg}
            alt="納保官"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform"
          />
        </div>
      )}

      {characterId === 'taxOfficer' && (
        <div className="w-full h-full rounded-full overflow-hidden border-3 border-[#10b981] bg-emerald-950 shadow-md flex items-center justify-center relative">
          <img
            src={epidemicTaxHeroImg}
            alt="防疫尖兵"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform"
          />
        </div>
      )}
    </motion.div>
  );
};
