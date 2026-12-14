import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Check, ZoomIn } from 'lucide-react';
import { Language, CharacterId } from '../types';
import { CHARACTERS } from '../data/gameData';
import { i18n, getText } from '../data/i18n';
import { CuteCharacterAvatar } from './CuteCharacterAvatar';
import { ImagePreviewModal } from './ImagePreviewModal';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  selectedCharacterId: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
  onClose: () => void;
}

export const CharacterSelectModal: React.FC<Props> = ({
  language,
  selectedCharacterId,
  onSelectCharacter,
  onClose,
}) => {
  const [previewCharacterId, setPreviewCharacterId] = useState<CharacterId | null>(null);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col my-auto max-h-[85vh] relative"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-pink-500 to-rose-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black">{i18n.selectCharacter[language]}</h3>
              <p className="text-xs text-pink-100 font-medium">選擇您的冒險夥伴</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 text-white flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Character Cards Grid */}
        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto flex-1">
          {CHARACTERS.map((char) => {
            const isSelected = selectedCharacterId === char.id;

            return (
              <motion.div
                key={char.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playHop();
                  onSelectCharacter(char.id);
                }}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all flex items-start gap-3 relative overflow-hidden ${
                  isSelected
                    ? 'bg-amber-50/60 border-amber-400 ring-4 ring-amber-300/40 shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 bg-amber-500 text-white rounded-full p-1 shadow-xs">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className="relative group"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundManager.playClick();
                    setPreviewCharacterId(char.id);
                  }}
                  title="點擊顯示圖像"
                >
                  <CuteCharacterAvatar characterId={char.id} size={64} />
                  <div className="absolute -bottom-1 -right-1 bg-slate-900 text-amber-300 p-1 rounded-full border border-amber-400 opacity-90 group-hover:scale-110 transition-transform">
                    <ZoomIn className="w-3 h-3" />
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {getText(char.title, language)}
                  </span>
                  <h4 className="text-sm font-black text-slate-900 flex items-center justify-between">
                    <span>{getText(char.name, language)}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundManager.playClick();
                        setPreviewCharacterId(char.id);
                      }}
                      className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-0.5"
                    >
                      <ZoomIn className="w-2.5 h-2.5" />
                      <span>顯示圖像</span>
                    </button>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-snug font-medium">
                    {getText(char.bio, language)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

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
