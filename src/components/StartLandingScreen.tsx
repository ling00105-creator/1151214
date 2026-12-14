import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, MapPin, Check, Play, Compass, BookOpen, ZoomIn, Image as ImageIcon } from 'lucide-react';
import { Language, CharacterId } from '../types';
import { CHARACTERS } from '../data/gameData';
import { getText } from '../data/i18n';
import { CuteCharacterAvatar } from './CuteCharacterAvatar';
import { ImagePreviewModal } from './ImagePreviewModal';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  selectedCharacterId: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
  onStartAdventure: () => void;
  onOpenHouseTaxHealthCheck: () => void;
  onOpenSourceCode?: () => void;
}

export const StartLandingScreen: React.FC<Props> = ({
  language,
  selectedCharacterId,
  onSelectCharacter,
  onStartAdventure,
  onOpenHouseTaxHealthCheck,
  onOpenSourceCode,
}) => {
  const [previewCharacterId, setPreviewCharacterId] = useState<CharacterId | null>(null);
  const selectedChar = CHARACTERS.find((c) => c.id === selectedCharacterId) || CHARACTERS[0];

  return (
    <div className="min-h-screen w-full bg-[#FFFBEB] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden select-none">
      {/* Decorative background grid and map shapes */}
      <div className="absolute inset-0 bg-[radial-gradient(#2D3436_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-200/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center space-y-6 sm:space-y-8 z-10 my-auto">
        {/* Main Game Title Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
          className="text-center space-y-3"
        >
          {/* Top Tag Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E9FFC2] border-2 border-[#2D3436] text-[#2D3436] font-black text-xs sm:text-sm shadow-[2px_2px_0px_#2D3436]">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>新北市政府稅捐稽徵處 ‧ 房屋稅 2.0 租稅冒險</span>
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
          </div>

          {/* Theme Title */}
          <h1 className="text-3xl sm:text-5xl font-black text-[#2D3436] tracking-wider drop-shadow-sm flex items-center justify-center gap-2 flex-wrap text-center">
            <span className="text-emerald-600">🏠</span>
            <span className="bg-gradient-to-r from-[#2D3436] via-[#10b981] to-[#059669] bg-clip-text text-transparent">
              房屋稅率地圖~可愛稅務大冒險
            </span>
            <span className="text-amber-500">🗺️</span>
          </h1>

          <p className="text-sm sm:text-base font-bold text-slate-700 max-w-xl mx-auto leading-relaxed">
            歡迎來到房屋稅率地圖冒險！選擇您的專屬稅務夥伴，探索新北市房屋稅率、自用住宅判定與減免優惠，展開豐富闖關！
          </p>
        </motion.div>

        {/* Character Selection Section */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full bg-white rounded-3xl p-5 sm:p-8 border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] space-y-6"
        >
          {/* Section Header */}
          <div className="text-center space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-[#2D3436] flex items-center justify-center gap-2">
              <Compass className="w-5 h-5 text-emerald-600" />
              <span>請選擇您的冒險角色</span>
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              點選下方圓形角色頭像，選擇您的冒險夥伴
            </p>
          </div>

          {/* Round Avatar Circles Bar ("以角色頭像座小圓圖") */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2">
            {CHARACTERS.map((char) => {
              const isSelected = selectedCharacterId === char.id;

              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => {
                    soundManager.playHop();
                    onSelectCharacter(char.id);
                  }}
                  className="flex flex-col items-center gap-2 group outline-none focus:outline-none"
                >
                  {/* Round Avatar Circle Container */}
                  <div
                    className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-amber-100 border-[#2D3436] ring-4 ring-amber-400 scale-110 shadow-[4px_4px_0px_#2D3436]'
                        : 'bg-slate-50 border-slate-300 hover:border-[#2D3436] hover:scale-105 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 z-20 w-7 h-7 rounded-full bg-emerald-500 border-2 border-[#2D3436] text-white flex items-center justify-center shadow-xs"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </motion.div>
                    )}

                    {/* Cute SVG Avatar inside Circle */}
                    <CuteCharacterAvatar
                      characterId={char.id}
                      size={68}
                      isAnimated={isSelected}
                      expression={isSelected ? 'happy' : 'thinking'}
                    />
                  </div>

                  {/* Character Name Label */}
                  <span
                    className={`text-xs sm:text-sm font-black transition-colors ${
                      isSelected
                        ? 'text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-full border border-emerald-300'
                        : 'text-slate-600 group-hover:text-slate-900'
                    }`}
                  >
                    {getText(char.name, language).split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Character Preview Box */}
          <motion.div
            key={selectedChar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-amber-50/80 rounded-2xl p-4 sm:p-5 border-2 border-[#2D3436] flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shadow-[2px_2px_0px_#2D3436]"
          >
            {/* Big Avatar with click to preview */}
            <div
              onClick={() => {
                soundManager.playClick();
                setPreviewCharacterId(selectedChar.id);
              }}
              className="shrink-0 p-2 bg-white rounded-2xl border-2 border-[#2D3436] cursor-pointer hover:scale-105 transition-transform group relative"
              title="點擊顯示高解析度圖像"
            >
              <CuteCharacterAvatar
                characterId={selectedChar.id}
                size={84}
                expression="happy"
              />
              <div className="absolute -bottom-2 bg-slate-900 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full border border-amber-400 flex items-center gap-1 shadow-xs opacity-90 group-hover:opacity-100">
                <ZoomIn className="w-3 h-3" />
                <span>顯示圖像</span>
              </div>
            </div>

            {/* Information */}
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-xs font-extrabold bg-amber-200 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-300">
                  {getText(selectedChar.title, language)}
                </span>
                <h3 className="text-lg font-black text-[#2D3436]">
                  {getText(selectedChar.name, language)}
                </h3>
              </div>

              {/* Dialogue Bubble */}
              <div className="relative bg-white p-3 rounded-2xl border border-slate-300 text-xs text-slate-700 font-bold leading-relaxed shadow-xs">
                💬 「{getText(selectedChar.dialogue.welcome, language)}」
              </div>
            </div>
          </motion.div>

          {/* Start Adventure Action Button */}
          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                soundManager.playYes();
                onStartAdventure();
              }}
              className="w-full sm:w-auto min-w-[280px] py-4 px-8 rounded-2xl bg-[#E9FFC2] hover:bg-[#2D3436] hover:text-white border-3 border-[#2D3436] text-[#2D3436] font-black text-xl shadow-[5px_5px_0px_#2D3436] flex items-center justify-center gap-3 transition-all active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer group"
            >
              <Play className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
              <span>進入探險 🚀</span>
            </button>


          </div>
        </motion.div>
      </div>

      {/* Image Full Resolution Preview Lightbox Modal */}
      {previewCharacterId && (
        <ImagePreviewModal
          characterId={previewCharacterId}
          language={language}
          onClose={() => setPreviewCharacterId(null)}
        />
      )}
    </div>
  );
};
