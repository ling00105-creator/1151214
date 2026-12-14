import React, { useState } from 'react';
import { X, Copy, Check, Code2, Github, Download, FileCode, ExternalLink, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/soundManager';

interface Props {
  onClose: () => void;
}

const CORE_FILES = [
  {
    name: 'CuteTaxAdventureView.tsx',
    path: '/src/components/CuteTaxAdventureView.tsx',
    description: '房屋稅2.0 可愛大冒險主畫面與決策樹冒險問答關卡元件',
    code: `import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, ExternalLink, RotateCcw, CheckCircle2, ArrowLeft, Sparkles } from 'lucide-react';
import { Language, CharacterId } from '../types';
import { CuteCharacterAvatar } from './CuteCharacterAvatar';
import { soundManager } from '../utils/soundManager';
import { CHARACTERS } from '../data/gameData';
import { getText } from '../data/i18n';

// 房屋稅 2.0 決策樹邏輯與問答關卡數據
const NODES = {
  Q1: {
    text: "您的房屋目前閒置(未使用)?\\n(或是剛興建完成待銷售)",
    yes: "Q1_1",
    no: "Q2_1",
  },
  Q1_1: {
    text: "您的建物用途為住家用(集合住宅)?\\n(請參閱房屋權狀或使用執照)",
    yes: "Q1_2",
    no: "R_NonRes",
  },
  // ...完整關卡決策樹數據
};

export const CuteTaxAdventureView = ({ selectedCharacterId, onGoHome }) => {
  // 遊戲進行與步驟推進狀態
  const [nodeHistory, setNodeHistory] = useState(['Q1']);
  return (
    <div className="adventure-container">
      {/* 橢圓軌道地圖與互動闖關內容 */}
    </div>
  );
};`,
  },
  {
    name: 'HouseTaxHealthCheckModal.tsx',
    path: '/src/components/HouseTaxHealthCheckModal.tsx',
    description: '房屋稅 2.0 智慧健檢試算與申辦輔導彈窗',
    code: `import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle2, RotateCcw, ArrowLeft, ExternalLink } from 'lucide-react';

export const HouseTaxHealthCheckModal = ({ onClose }) => {
  // 全國歸戶與自住/非自住差別稅率試算模組
  return (
    <div className="modal-backdrop">
      {/* 試算與決策診斷 */}
    </div>
  );
};`,
  },
  {
    name: 'soundManager.ts',
    path: '/src/utils/soundManager.ts',
    description: '正宗原汁原味背景音樂與 Web Audio API 歡快音效引擎',
    code: `// 音效與背景音樂播放器
class SoundManager {
  private bgmAudio: HTMLAudioElement | null = null;
  
  public startBgm() {
    // 播放原汁原味歡快背景音樂
    this.initBgmAudio();
    if (this.bgmAudio) {
      this.bgmAudio.play();
    }
  }

  public playYes() {
    // 答對/選擇讚許音效
  }

  public playWrong() {
    // 答錯/提醒童趣 Q 彈音效
  }
}

export const soundManager = new SoundManager();`,
  },
  {
    name: 'App.tsx',
    path: '/src/App.tsx',
    description: '應用程式主架構、路由切換與狀態持久化 (LocalStorage)',
    code: `import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CuteTaxAdventureView } from './components/CuteTaxAdventureView';
import { StartLandingScreen } from './components/StartLandingScreen';

export default function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);
  
  return (
    <div className="min-h-screen bg-[#FFFBEB]">
      {!isGameStarted ? (
        <StartLandingScreen onStartAdventure={() => setIsGameStarted(true)} />
      ) : (
        <CuteTaxAdventureView />
      )}
    </div>
  );
}`,
  },
];

export const SourceCodeModal: React.FC<Props> = ({ onClose }) => {
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeFile = CORE_FILES[activeFileIndex];

  const handleCopyCode = () => {
    soundManager.playClick();
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D3436]/80 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-[#FFFBEB] border-4 border-[#2D3436] rounded-3xl w-full max-w-4xl shadow-[10px_10px_0px_#2D3436] flex flex-col max-h-[90vh] overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="bg-[#FFD93D] border-b-4 border-[#2D3436] p-4 md:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white border-3 border-[#2D3436] rounded-2xl shadow-[2px_2px_0px_#2D3436]">
              <Code2 className="w-6 h-6 text-[#2D3436]" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-black text-[#2D3436] flex items-center gap-2">
                <span>專案核心程式碼與 GitHub 匯出說明</span>
                <span className="bg-[#2D3436] text-[#FFD93D] text-xs font-black px-2 py-0.5 rounded-full">
                  v3.0
                </span>
              </h2>
              <p className="text-xs font-bold text-[#2D3436]/80">
                可直接瀏覽、複製核心原始碼，或透過 AI Studio 介面匯出至 GitHub
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="p-2 rounded-2xl bg-white hover:bg-[#2D3436] hover:text-white border-3 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 md:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* GitHub Export / Download ZIP Guide Box */}
          <div className="bg-[#E9FFC2] border-4 border-[#2D3436] rounded-2xl p-4 md:p-5 shadow-[4px_4px_0px_#2D3436] space-y-3">
            <div className="flex items-center gap-2 text-[#2D3436]">
              <Github className="w-5 h-5 text-black" />
              <h3 className="font-black text-sm md:text-base">
                🚀 如何將專案匯出至 GitHub 或下載完整原始碼 (ZIP)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-bold text-[#2D3436]/90">
              <div className="bg-white border-2 border-[#2D3436] p-3 rounded-xl space-y-1 shadow-[2px_2px_0px_#2D3436]">
                <div className="flex items-center gap-1.5 font-black text-emerald-900">
                  <Github className="w-4 h-4" />
                  <span>方法一：匯出至 GitHub</span>
                </div>
                <p className="leading-relaxed">
                  1. 點擊畫面右上角的「設定 / 匯出 (Settings & Export)」選單。<br />
                  2. 選擇「Export to GitHub」。<br />
                  3. 授權 GitHub 並選擇儲存庫即可自動同步發布。
                </p>
              </div>

              <div className="bg-white border-2 border-[#2D3436] p-3 rounded-xl space-y-1 shadow-[2px_2px_0px_#2D3436]">
                <div className="flex items-center gap-1.5 font-black text-indigo-900">
                  <Download className="w-4 h-4" />
                  <span>方法二：下載完整 ZIP 壓縮檔</span>
                </div>
                <p className="leading-relaxed">
                  1. 點擊右上方「設定 / 匯出」功能圖示。<br />
                  2. 點選「Download ZIP」。<br />
                  3. 下載後解壓縮，即可在本地使用 <code className="bg-slate-100 px-1 py-0.5 rounded border border-slate-300">npm run dev</code> 開發。
                </p>
              </div>
            </div>
          </div>

          {/* File Selector Tabs */}
          <div className="space-y-3">
            <span className="text-xs font-black text-[#2D3436] uppercase tracking-wider flex items-center gap-1">
              <FileCode className="w-4 h-4 text-amber-700" />
              <span>檢視核心檔案 (Core Source Files)</span>
            </span>

            <div className="flex flex-wrap gap-2 border-b-2 border-[#2D3436] pb-2">
              {CORE_FILES.map((file, idx) => (
                <button
                  key={file.name}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveFileIndex(idx);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-3 border-[#2D3436] font-black text-xs transition-all cursor-pointer ${
                    activeFileIndex === idx
                      ? 'bg-[#FFD93D] text-[#2D3436] shadow-[3px_3px_0px_#2D3436]'
                      : 'bg-white text-slate-700 hover:bg-slate-100 shadow-[1px_1px_0px_#2D3436]'
                  }`}
                >
                  {file.name}
                </button>
              ))}
            </div>

            {/* Active Code Box */}
            <div className="bg-[#1A1A1A] border-4 border-[#2D3436] rounded-2xl p-4 shadow-[6px_6px_0px_#2D3436] space-y-3 relative">
              <div className="flex items-center justify-between text-xs text-amber-300 font-mono border-b border-slate-700 pb-2">
                <span>📁 {activeFile.path}</span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 bg-[#FFD93D] text-[#2D3436] font-black rounded-lg border border-[#2D3436] hover:scale-105 transition-transform flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? '已複製！' : '複製程式碼'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-300 font-bold italic">
                💡 {activeFile.description}
              </p>

              <pre className="text-xs font-mono text-emerald-400 bg-black/50 p-3 rounded-xl overflow-x-auto max-h-[280px] leading-relaxed">
                <code>{activeFile.code}</code>
              </pre>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#2D3436] p-3 text-center border-t-4 border-[#2D3436]">
          <p className="text-xs font-bold text-white/80">
            新北市政府稅務局 房屋稅2.0 可愛大冒險 ‧ Open Source Core
          </p>
        </div>

      </div>
    </div>
  );
};
