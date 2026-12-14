import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Search, ShieldCheck, Receipt, Trees, Castle, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { i18n } from '../data/i18n';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  onClose: () => void;
}

interface CodexArticle {
  id: string;
  category: 'invoice' | 'income' | 'local' | 'rights';
  title: string;
  summary: string;
  content: string[];
  icon: string;
}

const ARTICLES: CodexArticle[] = [
  {
    id: 'c1',
    category: 'invoice',
    title: '雲端發票載具與歸戶完整指南',
    summary: '了解手機條碼、悠遊卡、信用卡發票歸戶秘訣與中獎自動匯款',
    content: [
      '📱 手機條碼：至財政部電子發票整合服務平台申請，購物出示即可儲存雲端發票。',
      '🔗 載具歸戶：可將悠遊卡、一卡通、信用卡、電商會員帳號集中歸戶至手機條碼。',
      '💰 專屬獎項：雲端發票除一般開獎外，享有高額雲端發票專屬獎加碼對獎機會！',
      '🏦 免扣稅金：設定中獎自動匯款指定金融帳戶，免去 0.4% 印花稅與臨櫃領獎手續。',
    ],
    icon: '📱',
  },
  {
    id: 'c2',
    category: 'income',
    title: '綜合所得稅扣除額擇優試算',
    summary: '標準扣除額 vs 列舉扣除額（醫藥費、保險、房租）與長照特別扣除額',
    content: [
      '⚖️ 扣除額擇優：報稅時「標準扣除額」與「列舉扣除額」二選一，試算金額較高者可省最多稅。',
      '🏥 列舉扣除：包含保險費（人身險2.4萬/人，健保費無上限）、醫藥生育費（無上限）與房租支出。',
      '👶 長照與幼兒：符合規定者享有長照特別扣除額（12萬元/人）及幼兒學前特別扣除額。',
      '💡 系統試算：財政部報稅軟體會自動幫納稅人試算最有利的扣除組合！',
    ],
    icon: '🌲',
  },
  {
    id: 'c3',
    category: 'local',
    title: '地方稅三大主力：牌照稅、房屋稅、地價稅',
    summary: '開徵月份記憶口訣與自用住宅用地優惠稅率申請（9月22日前）',
    content: [
      '🗓️ 開徵月份口訣：4月使用牌照稅、5月房屋稅、11月地價稅！',
      '🏡 自用住宅優惠：地價稅自用住宅用地享 2‰ 優惠稅率（一般稅率 10‰～55‰），相差5倍以上！',
      '⏰ 申請期限：地價稅優惠稅率請於每年 9 月 22 日前提出申請，當年度即可適用。',
    ],
    icon: '🏰',
  },
  {
    id: 'c4',
    category: 'rights',
    title: '納稅者權利保護法與納保官三大任務',
    summary: '溝通協調、申訴陳情與行政救濟諮詢，維護租稅公平與人民權益',
    content: [
      '⚖️ 納保官職責：我國依《納稅者權利保護法》設納稅者權利保護官，為民眾免費提供稅務諮詢。',
      '🤝 三大任務：1. 協助稅捐爭議溝通協調 2. 受理申訴與陳情 3. 提供復查與行政救濟諮詢指導。',
      '🛡️ 基本生活費不課稅：憲法保障納稅者及扶養親屬維持基本生活所需費用不得課徵所得稅！',
      '📮 申請方式：可透過臨櫃、郵寄、電話或財政部網站線上免費申請納保官協助！',
    ],
    icon: '⚖️',
  },
];

export const TaxCodexModal: React.FC<Props> = ({ language, onClose }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'invoice' | 'income' | 'local' | 'rights'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesTab = activeTab === 'all' || article.category === activeTab;
    const matchesSearch =
      article.title.includes(searchQuery) ||
      article.summary.includes(searchQuery) ||
      article.content.some((c) => c.includes(searchQuery));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col my-auto max-h-[85vh]"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black">{i18n.taxCodex[language]}</h3>
              <p className="text-xs text-emerald-100 font-medium">租稅小百科 & 納保官特輯</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 text-white flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋稅務關鍵字 (例如：納保官、載具、自用住宅)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('all');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'all' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              全部 (All)
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('invoice');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'invoice' ? 'bg-pink-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              📱 雲端發票
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('income');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'income' ? 'bg-amber-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              🌲 綜所稅
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('local');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'local' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              🏰 地方稅
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('rights');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'rights' ? 'bg-emerald-700 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              ⚖️ 納保官與權利
            </button>
          </div>
        </div>

        {/* Articles Content */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {filteredArticles.map((article) => (
            <div key={article.id} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{article.icon}</span>
                <div>
                  <h4 className="text-sm font-black text-slate-900">{article.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{article.summary}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                {article.content.map((point, i) => (
                  <p key={i} className="text-xs text-slate-700 leading-relaxed font-medium">
                    {point}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
