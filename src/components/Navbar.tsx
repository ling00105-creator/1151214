import React from 'react';
import { Volume2, User, Globe } from 'lucide-react';
import { Language, CharacterId } from '../types';
import { i18n, getText } from '../data/i18n';
import { CHARACTERS } from '../data/gameData';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  selectedCharacterId: CharacterId;
  onOpenSoundSettings: () => void;
  onOpenHouseTaxHealthCheck: () => void;
  onOpenCharacterSelect: () => void;
  onOpenTestPanel: () => void;
  onOpenSourceCode?: () => void;
  onGoHome?: () => void;
}

export const Navbar: React.FC<Props> = ({
  language,
  onLanguageChange,
  selectedCharacterId,
  onOpenSoundSettings,
  onOpenHouseTaxHealthCheck,
  onOpenCharacterSelect,
  onOpenTestPanel,
  onOpenSourceCode,
  onGoHome,
}) => {
  const charInfo = CHARACTERS.find((c) => c.id === selectedCharacterId) || CHARACTERS[0];

  const handleBtnClick = (action: () => void) => {
    soundManager.playClick();
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFD93D] border-b-4 border-[#2D3436] shadow-[0_4px_0_0_#2D3436] px-3 py-2 md:px-6 md:py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: App Logo & Character Tag */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => handleBtnClick(onGoHome || onOpenCharacterSelect)}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-2xl ${charInfo.avatarBg} border-3 border-[#2D3436] flex items-center justify-center text-xl shadow-[2px_2px_0px_#2D3436] transition-transform group-hover:scale-105`}>
              {selectedCharacterId === 'rabbit' && '🐒'}
              {selectedCharacterId === 'bear' && '🐻'}
              {selectedCharacterId === 'dog' && '🐶'}
              {selectedCharacterId === 'taxOfficer' && '⚖️'}
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black text-[#2D3436] uppercase italic tracking-tight flex items-center gap-1.5">
                {i18n.appName[language]}
                <span className="hidden sm:inline-block text-xs font-black px-2.5 py-0.5 rounded-xl bg-white text-[#2D3436] border-2 border-[#2D3436] shadow-[1px_1px_0px_#2D3436]">
                  {getText(charInfo.name, language)}
                </span>
              </h1>
              <p className="text-xs font-bold text-[#2D3436]/80 hidden md:block">
                {i18n.appSubtitle[language]}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Navigation Action Buttons */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {/* Character Switch Button */}
          <button
            onClick={() => handleBtnClick(onOpenCharacterSelect)}
            className="p-2 rounded-2xl bg-white hover:bg-[#2D3436] hover:text-white text-[#2D3436] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all flex items-center gap-1.5 text-xs font-black"
            title={i18n.selectCharacter[language]}
          >
            <User className="w-4 h-4 text-pink-500" />
            <span className="hidden lg:inline">{i18n.selectCharacter[language]}</span>
          </button>

          {/* Sound & Music Button */}
          <button
            onClick={() => handleBtnClick(onOpenSoundSettings)}
            className="p-2 rounded-2xl bg-white hover:bg-[#2D3436] hover:text-white text-[#2D3436] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all"
            title={i18n.soundSettings[language]}
          >
            <Volume2 className="w-4 h-4 text-indigo-600" />
          </button>

          {/* Language Switcher Dropdown */}
          <div className="relative group">
            <button className="p-2 rounded-2xl bg-white hover:bg-[#2D3436] hover:text-white text-[#2D3436] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all flex items-center gap-1 text-xs font-black">
              <Globe className="w-4 h-4 text-blue-600" />
              <span className="uppercase text-xs font-black">{language === 'zh-TW' ? '繁中' : language.toUpperCase()}</span>
            </button>
            <div className="absolute right-0 top-full mt-1.5 hidden group-hover:block group-focus-within:block bg-white border-4 border-[#2D3436] rounded-2xl shadow-[6px_6px_0px_#2D3436] py-1 w-36 z-50">
              <button
                onClick={() => handleBtnClick(() => onLanguageChange('zh-TW'))}
                className={`w-full text-left px-3 py-2 text-xs font-black flex items-center justify-between hover:bg-[#FFD93D] ${language === 'zh-TW' ? 'text-indigo-900 font-black bg-amber-100' : 'text-[#2D3436]'}`}
              >
                <span>🇹🇼 繁體中文</span>
              </button>
              <button
                onClick={() => handleBtnClick(() => onLanguageChange('en'))}
                className={`w-full text-left px-3 py-2 text-xs font-black flex items-center justify-between hover:bg-[#FFD93D] ${language === 'en' ? 'text-indigo-900 font-black bg-amber-100' : 'text-[#2D3436]'}`}
              >
                <span>🇺🇸 English</span>
              </button>
              <button
                onClick={() => handleBtnClick(() => onLanguageChange('ja'))}
                className={`w-full text-left px-3 py-2 text-xs font-black flex items-center justify-between hover:bg-[#FFD93D] ${language === 'ja' ? 'text-indigo-900 font-black bg-amber-100' : 'text-[#2D3436]'}`}
              >
                <span>🇯🇵 日本語</span>
              </button>
            </div>
          </div>


        </div>
      </div>
    </header>
  );
};
