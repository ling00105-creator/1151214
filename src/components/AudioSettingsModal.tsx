import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, Music, Bell } from 'lucide-react';
import { Language } from '../types';
import { i18n } from '../data/i18n';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  onClose: () => void;
}

export const AudioSettingsModal: React.FC<Props> = ({ language, onClose }) => {
  const [sfx, setSfx] = useState(soundManager.getSfxEnabled());
  const [bgm, setBgm] = useState(soundManager.getBgmEnabled());
  const [volume, setVolume] = useState(soundManager.getVolume());

  const handleToggleSfx = () => {
    const next = !sfx;
    setSfx(next);
    soundManager.setSfxEnabled(next);
    if (next) soundManager.playClick();
  };

  const handleToggleBgm = () => {
    const next = !bgm;
    setBgm(next);
    soundManager.setBgmEnabled(next);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundManager.setVolume(val);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-100 p-6 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-indigo-600 font-black text-lg">
            <Volume2 className="w-5 h-5" />
            <h3>{i18n.soundSettings[language]}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 text-xs font-semibold text-slate-700">
          {/* SFX Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-pink-500" />
              <span>{i18n.sfxToggle[language]}</span>
            </div>
            <button
              onClick={handleToggleSfx}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                sfx ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  sfx ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* BGM Toggle & Track Switcher */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-purple-500" />
                <span>{i18n.bgmToggle[language]}</span>
              </div>
              <button
                onClick={handleToggleBgm}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  bgm ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    bgm ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Track Switcher Options */}
            <div className="pt-1 border-t border-slate-200/80">
              <div className="p-2.5 rounded-xl border-2 bg-indigo-50/80 border-[#2D3436] text-[#2D3436] font-black shadow-[2px_2px_0px_#2D3436] flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs flex items-center gap-1.5">
                    <span>🎶</span> 房屋稅大地圖主題曲 (BGM)
                  </span>
                  <span className="text-[10px] text-slate-600 font-medium">已載入此網頁之原汁原味歡快背景音樂</span>
                </div>
                <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">播放中</span>
              </div>
            </div>
          </div>

          {/* Volume Slider */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span>{i18n.masterVolume[language]}</span>
              <span className="font-bold text-indigo-600">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Sound Test Buttons */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Sound Test (音效測試)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => soundManager.playCorrect()}
                className="py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs"
              >
                🔔 正確 Chime
              </button>
              <button
                onClick={() => soundManager.playWrong()}
                className="py-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 font-bold text-xs"
              >
                ❌ 錯誤 Buzz
              </button>
              <button
                onClick={() => soundManager.playVictory()}
                className="py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-bold text-xs"
              >
                🎺 勝利 Fanfare
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
