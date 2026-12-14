import React from 'react';
import { motion } from 'motion/react';
import { Wrench, Unlock, RotateCcw, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { i18n } from '../data/i18n';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  onUnlockAllStages: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const TestPanelModal: React.FC<Props> = ({
  language,
  onUnlockAllStages,
  onResetProgress,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-100 p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-slate-800 font-black text-lg">
            <Wrench className="w-5 h-5 text-indigo-600" />
            <h3>{i18n.testMode[language]}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-slate-500 font-medium">
          開發測試與展示工具：快速解鎖全關卡地圖或重置資料以進行完整測試。
        </p>

        <div className="space-y-3">
          <button
            onClick={() => {
              soundManager.playUnlock();
              onUnlockAllStages();
              onClose();
            }}
            className="w-full py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Unlock className="w-4 h-4" />
            <span>{i18n.unlockAllStages[language]}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onResetProgress();
              onClose();
            }}
            className="w-full py-3 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{i18n.resetProgress[language]}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
