import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, Sparkles, Download, ShieldCheck } from 'lucide-react';
import { CharacterId, Language } from '../types';
import { CHARACTERS } from '../data/gameData';
import { getText } from '../data/i18n';
import { soundManager } from '../utils/soundManager';
import nightOwlExplorerImg from '../assets/images/night_owl_explorer.png';
import epidemicTaxHeroImg from '../assets/images/regenerated_image_1785766367768.png';
import taxOmbudsmanAvatarImg from '../assets/images/regenerated_image_1785767348098.png';
import shovelSuperheroImg from '../assets/images/shovel_superhero_1785681303845.jpg';

interface Props {
  characterId: CharacterId;
  language?: Language;
  onClose: () => void;
}

const CHARACTER_IMAGE_MAP: Record<CharacterId, { src: string; alt: string }> = {
  rabbit: {
    src: nightOwlExplorerImg,
    alt: '暗光鳥探險家 夜行守護 房屋稅智慧通',
  },
  bear: {
    src: shovelSuperheroImg,
    alt: '鏟子超人 聰明節稅超人',
  },
  dog: {
    src: taxOmbudsmanAvatarImg,
    alt: '納保官 納保服務與權益關懷',
  },
  taxOfficer: {
    src: epidemicTaxHeroImg,
    alt: '防疫尖兵 節稅宣導隊長',
  },
};

export const ImagePreviewModal: React.FC<Props> = ({
  characterId,
  language = 'zh-TW' as Language,
  onClose,
}) => {
  const character = CHARACTERS.find((c) => c.id === characterId) || CHARACTERS[0];
  const imageData = CHARACTER_IMAGE_MAP[characterId] || CHARACTER_IMAGE_MAP.rabbit;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] w-full max-w-lg overflow-hidden flex flex-col relative my-auto"
        >
          {/* Header Bar */}
          <div className="bg-[#2D3436] text-white p-4 flex items-center justify-between border-b-4 border-[#2D3436]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 fill-amber-300" />
              <h3 className="font-black text-base sm:text-lg tracking-wide">
                🖼️ 角色圖像特寫展示
              </h3>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                onClose();
              }}
              className="w-9 h-9 rounded-full bg-slate-700 hover:bg-rose-600 text-white flex items-center justify-center font-bold transition-colors cursor-pointer"
              title="關閉"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body content with image display */}
          <div className="p-5 sm:p-6 flex flex-col items-center space-y-5 bg-[#FFFBEB]">
            {/* Full High-Res Character Artwork Frame */}
            <div className="relative w-full aspect-square max-w-[340px] rounded-2xl overflow-hidden border-4 border-[#2D3436] bg-slate-900 shadow-[6px_6px_0px_#2D3436] group">
              <img
                src={imageData.src}
                alt={imageData.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />

              {/* High-res image badge overlay */}
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-amber-300 px-3 py-1 rounded-full text-xs font-black border border-amber-400/40 flex items-center gap-1 shadow-md">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>全高清原圖</span>
              </div>
            </div>

            {/* Character Info Card */}
            <div className="w-full bg-white p-4 rounded-2xl border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                <span>{getText(character.title, language)}</span>
              </div>

              <h4 className="text-xl font-black text-[#2D3436]">
                {getText(character.name, language)}
              </h4>

              <p className="text-xs font-bold text-slate-600 leading-relaxed max-w-sm mx-auto">
                {getText(character.bio, language)}
              </p>
            </div>

            {/* Action buttons */}
            <div className="w-full flex items-center gap-3 pt-1">
              <a
                href={imageData.src}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#E9FFC2] hover:bg-[#2D3436] hover:text-white border-3 border-[#2D3436] text-[#2D3436] font-black text-sm shadow-[3px_3px_0px_#2D3436] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>新視窗開啟原圖</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onClose();
                }}
                className="py-3 px-6 rounded-xl bg-white hover:bg-slate-100 border-3 border-[#2D3436] text-[#2D3436] font-black text-sm shadow-[3px_3px_0px_#2D3436] transition-all cursor-pointer"
              >
                關閉
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
