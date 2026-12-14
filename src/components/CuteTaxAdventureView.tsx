import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, ExternalLink, RotateCcw, CheckCircle2, ArrowLeft, Compass } from 'lucide-react';
import { Language, CharacterId } from '../types';
import { CuteCharacterAvatar } from './CuteCharacterAvatar';
import { soundManager } from '../utils/soundManager';
import { CHARACTERS } from '../data/gameData';
import { getText } from '../data/i18n';

interface Props {
  language: Language;
  selectedCharacterId: CharacterId;
  onOpenCharacterSelect: () => void;
  onGoHome: () => void;
}

const EXTERNAL_LINKS: Record<string, string> = {
  '前往申請-線上申辦': 'https://einvdonate.tax.ntpc.gov.tw:8444/houCase/ApplyForm?CaseType=3',
  '公益出租人查詢網': 'https://nprent.nlma.gov.tw/nprent/',
  '公益出租人資格認定：直轄市、縣(市)聯絡窗口': 'https://pip.moi.gov.tw/Publicize/Info/B4050?n=%E5%85%AC%E7%9B%8A%E5%87%BA%E7%A7%9F%E4%BA%BA-%E8%81%AF%E7%B5%A1%E7%AA%97%E5%8F%A3',
  '公益出租人專區': 'https://pip.moi.gov.tw/Publicize/Info/B4050',
  '社會住宅專區': 'https://pip.moi.gov.tw/Publicize/Info/B5010',
  '瞭解更多': 'https://www.tax.ntpc.gov.tw/dl-6949-885aab595f7d4a3a85756007ce230c9d.html',
};

interface NodeData {
  text?: string;
  yes?: string;
  no?: string;
  links?: string[];
  result?: string;
}

const NODES: Record<string, NodeData> = {
  Q1: {
    text: "您的房屋目前閒置(未使用)?\n(或是剛興建完成待銷售)",
    yes: "Q1_1",
    no: "Q2_1",
  },
  Q1_1: {
    text: "您的建物用途為住家用(集合住宅)?\n(請參閱房屋權狀或使用執照、無使用執照則看土地使用分區)",
    yes: "Q1_2",
    no: "R_NonRes",
  },
  Q1_2: {
    text: "房屋所有人為自然人?\n(選否：非自然人，如公司、協會...等)",
    yes: "Q1_3",
    no: "Q1_6",
  },
  Q1_3: {
    text: "您的房屋為繼承取得?",
    yes: "Q1_4",
    no: "Q1_5",
  },
  Q1_4: {
    text: "房屋與他人共有?\n(非個人持有全部)",
    yes: "R_InhShare",
    no: "R_OtherNonSelf",
  },
  Q1_5: {
    text: "房屋所有人為使用執照之起造人且為待銷售房屋?",
    yes: "R_Builder",
    no: "R_OtherNonSelf",
  },
  Q1_6: {
    text: "房屋所有人為使用執照之起造人且為待銷售房屋?",
    yes: "R_Builder",
    no: "R_OtherNonSelf",
  },
  Q2_1: {
    text: "您的房屋實際使用情形為住家用?",
    yes: "Q2_3",
    no: "Q2_2",
  },
  Q2_2: {
    text: "您的房屋是作以下使用?\n(符合其中一項選是)\n*營業\n*私人醫院\n*診所\n*自由職業事務所使用",
    yes: "R_Business",
    no: "R_NonRes",
  },
  Q2_3: {
    text: "房屋所有人為自然人?\n(選否：非自然人，如公司、協會...等)",
    yes: "Q2_4",
    no: "Q2_14",
  },
  Q2_4: {
    text: "是否「同時」符合下述條件?\n☑ 房屋無出租或供營業使用\n☑ 房屋供本人、配偶或直系親屬實際居住使用並「辦竣戶籍登記」\n☑ 本人、配偶及未成年子女合計全國3戶以內",
    yes: "R_Self",
    no: "Q2_6",
  },
  Q2_5: {
    text: "是否「同時」符合下述條件?\n☑ 房屋現值在一定金額以下 \n(每年依各地方政府統計資料為準，新北市116年期房屋現值232萬2,200元以下者可適用)\n☑ 本人、配偶、未成年子女於全國僅持有1戶房屋",
    yes: "R_Self",
    no: "R_Self",
  },
  Q2_6: {
    text: "房屋是否出租他人住家使用?",
    yes: "Q2_7",
    no: "Q2_12",
  },
  Q2_7: {
    text: "房屋所有人是否經主管機關認定符合公益出租人資格?",
    links: ['公益出租人查詢網', '公益出租人專區', '公益出租人資格認定：直轄市、縣(市)聯絡窗口'],
    yes: "R_Charity",
    no: "Q2_8",
  },
  Q2_8: {
    text: "房屋是否經主管機關認定符合社會住宅?",
    links: ['社會住宅專區'],
    yes: "R_Social",
    no: "Q2_9",
  },
  Q2_9: {
    text: "是否同時符合?\n☑ 租金收入有申報所得稅\n☑ 租金收入達到本市一般租金標準",
    yes: "R_RentStandard",
    no: "Q2_10",
  },
  Q2_10: {
    text: "您的房屋為繼承取得?",
    yes: "Q2_11",
    no: "R_OtherNonSelf",
  },
  Q2_11: {
    text: "房屋與他人共有?\n(非個人持有全部)",
    yes: "R_InhShare",
    no: "R_OtherNonSelf",
  },
  Q2_12: {
    text: "您的房屋為繼承取得?",
    yes: "Q2_13",
    no: "R_OtherNonSelf",
  },
  Q2_13: {
    text: "房屋與他人共有?\n(非個人持有全部)",
    yes: "R_InhShare",
    no: "R_OtherNonSelf",
  },
  Q2_14: {
    text: "房屋是否出租他人住家使用?",
    yes: "Q2_15",
    no: "R_OtherNonSelf",
  },
  Q2_15: {
    text: "房屋所有人是否經主管機關認定符合公益出租人資格?",
    links: ['公益出租人查詢網', '公益出租人專區', '公益出租人資格認定：直轄市、縣(市)聯絡窗口'],
    yes: "R_Charity",
    no: "Q2_16",
  },
  Q2_16: {
    text: "房屋是否經主管機關認定符合社會住宅?",
    links: ['社會住宅專區'],
    yes: "R_Social",
    no: "Q2_17",
  },
  Q2_17: {
    text: "是否同時符合?\n☑ 租金收入有申報所得稅\n☑ 租金收入達到本市一般租金標準",
    yes: "R_RentStandard",
    no: "R_OtherNonSelf",
  },
  R_NonRes: {
    result: "您可能適用：非住家非營業用稅率 2%\n\n請於房屋稅開徵40日(即3月22日)前申請當期適用，逾期申請次期開始適用。\n(已適用該稅率，且未變更使用情形則無需申請)",
    links: ['前往申請-線上申辦', '瞭解更多'],
  },
  R_Business: {
    result: "您可能適用：營業用稅率 3% / 私人醫院、診所或自由職業事務所用稅率 3%\n\n請於房屋稅開徵40日(即3月22日)前申請當期適用，逾期申請次期開始適用。\n (已適用該稅率，且未變更使用情形則無需申請)",
    links: ['前往申請-線上申辦', '瞭解更多'],
  },
  R_InhShare: {
    result: "✔經健檢結果，您可能適用：非自住住家用稅率：繼承取得之共有房屋\n*如為分別共有房屋加計出租申報租賃所得達租金標準房屋\n全國歸戶(新北市稅率如下)   \n4戶以內每戶1.5%\n5~6戶每戶     2%\n7戶以上每戶  2.4%\n*如為公同共有房屋每戶皆1.5%",
    links: ['瞭解更多'],
  },
  R_OtherNonSelf: {
    result: "✔經健檢結果，您可能適用：其他非自住住家用稅率\n\n全國歸戶(新北市稅率如下)：\n2戶以內每戶3.2%\n3至4戶每戶3.8%\n5至6戶每戶4.2%\n7戶以上每戶4.8%",
    links: ['瞭解更多'],
  },
  R_Builder: {
    result: "您可能適用：非自住住家用稅率：起造人持有待銷售房屋\n\n房屋興建完成：\n持有1年內稅率                  2%\n持有超過1年，2年以內  2.4%\n持有超過2年，4年以內 3.6% \n持有超過4年，5年以內 4.2%\n持有超過5年                  4.8%\n\n如欲適用該稅率，請於房屋興建完成申報設立房屋稅籍時，填寫「房屋新建稅籍及使用情形申報書」提出申請。",
    links: ['瞭解更多'],
  },
  R_SingleSelf: {
    result: "您可能適用:自住用稅率  1或1.2%\n\n請於房屋稅開徵40日(即3月22日)前申請當期適用，逾期申請次期開始適用\n (已適用該稅率，且未變更使用情形、戶籍持續未中斷則無需申請)",
    links: ['前往申請-線上申辦', '瞭解更多'],
  },
  R_Self: {
    result: "您可能適用:自住用稅率  1或1.2%\n\n請於房屋稅開徵40日(即3月22日)前申請當期適用，逾期申請次期開始適用\n (已適用該稅率，且未變更使用情形、戶籍持續未中斷則無需申請)",
    links: ['前往申請-線上申辦', '瞭解更多'],
  },
  R_Charity: {
    result: "您可能適用：公益出租人出租使用稅率 1.2%\n\n*無須申請，經主管機關通報稅捐處主動核定。\n*如為共有房屋，僅有經主管機關認定符合公益出租資格的持分人適用公益出租人用稅率。",
    links: ['公益出租人查詢網', '公益出租人專區', '公益出租人資格認定：直轄市、縣(市)聯絡窗口', '瞭解更多'],
  },
  R_Social: {
    result: "您可能適用：社會住宅稅率 1.2%\n\n*無須申請，經主管機關通報稅捐處主動核定。",
    links: ['社會住宅專區', '瞭解更多'],
  },
  R_RentStandard: {
    result: "您可能適用：非自住住家用稅率：出租申報租賃所得達租金標準房屋\n全國歸戶(新北市稅率如下)：   \n4戶以內每戶  1.5%\n5~6戶每戶       2%\n7戶以上每戶  2.4%\n\n請於房屋稅開徵40日(即3月22日)前申請當期適用，逾期申請次期開始適用\n(申請時請檢附最新租約資料，如已適用該稅率，且未換約無需申請)",
    links: ['前往申請-線上申辦', '瞭解更多'],
  },
};

export const CuteTaxAdventureView: React.FC<Props> = ({
  language,
  selectedCharacterId = 'rabbit',
  onOpenCharacterSelect,
  onGoHome,
}) => {
  const [nodeHistory, setNodeHistory] = useState<string[]>(['Q1']);
  const currentNodeKey = nodeHistory[nodeHistory.length - 1];
  const currentNode = NODES[currentNodeKey] || NODES['Q1'];
  const isResult = Boolean(currentNode.result);

  const selectedChar = CHARACTERS.find((c) => c.id === selectedCharacterId) || CHARACTERS[0];

  const stepCount = nodeHistory.length;
  const currentStageId = isResult ? 5 : Math.min(stepCount, 4);

  const handleAnswer = (isYes: boolean) => {
    if (isYes) {
      soundManager.playYes();
    } else {
      soundManager.playNo();
    }

    const nextKey = isYes ? currentNode.yes : currentNode.no;
    if (nextKey && NODES[nextKey]) {
      const isNextResult = Boolean(NODES[nextKey].result);
      setNodeHistory((prev) => [...prev, nextKey]);

      if (isNextResult) {
        setTimeout(() => soundManager.playVictory(), 200);
      }
    }
  };

  const handleStepBack = () => {
    if (nodeHistory.length > 1) {
      soundManager.playNextQuestion();
      const prevHistory = nodeHistory.slice(0, nodeHistory.length - 1);
      setNodeHistory(prevHistory);
    }
  };

  const handleRestart = () => {
    soundManager.playClick();
    setNodeHistory(['Q1']);
  };

  const MINI_STAGES = [
    { id: 1, label: '🚩 起點', xPercent: 12, yPx: 48 },
    { id: 2, label: '關卡 2', xPercent: 31, yPx: 22 },
    { id: 3, label: '關卡 3', xPercent: 50, yPx: 14 },
    { id: 4, label: '關卡 4', xPercent: 69, yPx: 22 },
    { id: 5, label: '🏁 終點', xPercent: 88, yPx: 48 },
  ];

  const activeMiniPos = MINI_STAGES.find((s) => s.id === currentStageId) || MINI_STAGES[0];

  return (
    <div className="relative w-full min-h-[calc(100vh-65px)] bg-gradient-to-b from-amber-50 via-emerald-50 to-teal-100 flex flex-col items-center p-3 md:p-6 select-none">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#2D3436_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      {/* Main Adventure Container */}
      <div className="w-full max-w-3xl my-auto flex flex-col space-y-4 z-10">
        
        {/* Header Title Banner with Character Info */}
        <div className="bg-[#FFD93D] border-4 border-[#2D3436] rounded-3xl p-4 md:p-5 shadow-[6px_6px_0px_#2D3436] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCharacterSelect}
              className="relative p-1 bg-white border-3 border-[#2D3436] rounded-2xl shadow-[2px_2px_0px_#2D3436] hover:scale-105 transition-transform"
              title="更換夥伴角色"
            >
              <CuteCharacterAvatar characterId={selectedCharacterId} size={52} expression="happy" />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full border border-[#2D3436]">
                換人
              </span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black bg-[#2D3436] text-[#FFD93D] px-2 py-0.5 rounded-full">
                  {getText(selectedChar.title, language)}
                </span>
                <h2 className="text-lg md:text-xl font-black text-[#2D3436]">
                  可愛稅務大冒險
                </h2>
              </div>
              <p className="text-xs font-bold text-[#2D3436]/80 mt-0.5">
                夥伴：{getText(selectedChar.name, language)} ‧ 房屋稅2.0智慧健檢
              </p>
            </div>
          </div>

          <button
            onClick={onGoHome}
            className="px-3.5 py-2 rounded-2xl bg-white hover:bg-[#2D3436] hover:text-white border-3 border-[#2D3436] font-black text-xs shadow-[3px_3px_0px_#2D3436] flex items-center gap-1.5 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>返回主選單</span>
          </button>
        </div>

        {/* Elliptical Track Navigation Header */}
        <div className="bg-[#2D3436] rounded-3xl p-4 border-4 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] relative overflow-hidden">
          <div className="relative w-full h-[80px] flex items-center justify-center">
            {/* Elliptical Track SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 80" preserveAspectRatio="none">
              <ellipse
                cx="50"
                cy="40"
                rx="38"
                ry="26"
                fill="none"
                stroke="#FFD93D"
                strokeWidth="3.5"
                strokeDasharray="4 4"
              />
              <ellipse
                cx="50"
                cy="40"
                rx="38"
                ry="26"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                opacity="0.6"
              />
            </svg>

            {/* Stage Nodes on Ellipse */}
            {MINI_STAGES.map((s) => {
              const isReached = s.id <= currentStageId;
              const isCurrent = s.id === currentStageId;

              return (
                <div
                  key={s.id}
                  style={{ left: `${s.xPercent}%`, top: `${s.yPx}px` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                >
                  <div
                    className={`w-7 h-7 rounded-full border-2 border-[#2D3436] flex items-center justify-center font-black text-xs shadow-[2px_2px_0px_#2D3436] transition-all ${
                      isReached ? 'bg-[#FFD93D] text-[#2D3436]' : 'bg-slate-400 text-slate-700'
                    }`}
                  >
                    {s.id}
                  </div>
                  <span
                    className={`text-[10px] font-black mt-0.5 px-1.5 py-0.2 rounded-md ${
                      isCurrent
                        ? 'bg-[#E9FFC2] text-[#2D3436] border border-[#2D3436]'
                        : 'text-white/80'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}

            {/* Moving Character Marker */}
            <motion.div
              animate={{
                left: `${activeMiniPos.xPercent}%`,
                top: `${activeMiniPos.yPx - 28}px`,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="absolute -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center"
            >
              <CuteCharacterAvatar characterId={selectedCharacterId} size={36} />
              <div className="bg-[#FF8B13] text-white font-black text-[10px] px-2 py-0.2 rounded-full border border-[#2D3436] shadow-xs whitespace-nowrap">
                {isResult ? '🏁 抵達終點!' : `關卡 ${currentStageId}`}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Adventure Quiz / Result Card */}
        <div className="bg-[#FFFBEB] border-4 border-[#2D3436] rounded-3xl p-5 md:p-8 shadow-[8px_8px_0px_#2D3436] space-y-6">
          <AnimatePresence mode="wait">
            {!isResult ? (
              <motion.div
                key={currentNodeKey}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Step Bar & Back Button */}
                <div className="flex items-center justify-between">
                  {nodeHistory.length > 1 ? (
                    <button
                      onClick={handleStepBack}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border-3 border-[#2D3436] font-black text-xs shadow-[2px_2px_0px_#2D3436] hover:bg-[#2D3436] hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>上一題</span>
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-slate-500">
                      💡 請依實際狀況回答問題：
                    </span>
                  )}

                  <span className="bg-[#FFD93D] border-2 border-[#2D3436] px-3 py-1 font-black text-xs uppercase italic rounded-full shadow-[2px_2px_0px_#2D3436]">
                    問題 Step {stepCount}
                  </span>
                </div>

                {/* Question Display Box */}
                <div className="bg-white border-4 border-[#2D3436] p-6 rounded-2xl shadow-[6px_6px_0px_#2D3436] space-y-3">
                  <h3 className="text-lg md:text-xl font-black leading-relaxed whitespace-pre-line text-[#1A1A1A]">
                    {currentNode.text}
                  </h3>
                </div>

                {/* Question Related Links if available */}
                {currentNode.links && currentNode.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {currentNode.links.map((linkKey) => (
                      <a
                        key={linkKey}
                        href={EXTERNAL_LINKS[linkKey] || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E9FFC2] border-3 border-[#2D3436] font-bold text-xs text-[#2D3436] shadow-[3px_3px_0px_#2D3436] hover:bg-[#2D3436] hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>🔗 {linkKey}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Answer Options */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => handleAnswer(true)}
                    className="py-4 px-6 rounded-2xl bg-[#E9FFC2] border-4 border-[#2D3436] font-black text-xl text-[#2D3436] shadow-[6px_6px_0px_#2D3436] hover:translate-y-1 hover:shadow-[2px_2px_0px_#2D3436] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="text-2xl">⭕</span>
                    <span>是</span>
                  </button>
                  <button
                    onClick={() => handleAnswer(false)}
                    className="py-4 px-6 rounded-2xl bg-[#FFD1D1] border-4 border-[#2D3436] font-black text-xl text-[#2D3436] shadow-[6px_6px_0px_#2D3436] hover:translate-y-1 hover:shadow-[2px_2px_0px_#2D3436] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="text-2xl">❌</span>
                    <span>否</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Result Display */
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="bg-[#E9FFC2] border-4 border-[#2D3436] p-6 rounded-2xl shadow-[8px_8px_0px_#2D3436] space-y-4">
                  <div className="flex items-center gap-3 text-emerald-900 border-b-4 border-[#2D3436] pb-3">
                    <CheckCircle2 className="w-8 h-8 text-[#047857]" />
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                      ✔ 健檢結果計算完成
                    </h3>
                  </div>

                  <div className="text-base md:text-lg font-bold text-[#1A1A1A] whitespace-pre-wrap leading-relaxed">
                    {currentNode.result}
                  </div>
                </div>

                {/* External Action Links */}
                {currentNode.links && currentNode.links.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-black uppercase tracking-wider text-[#2D3436]">
                      相關申辦管道與說明連結：
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentNode.links.map((linkKey) => (
                        <a
                          key={linkKey}
                          href={EXTERNAL_LINKS[linkKey] || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFD93D] border-3 border-[#2D3436] font-black text-xs text-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:bg-[#2D3436] hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>🔗 {linkKey}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Controls */}
                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={handleStepBack}
                    className="flex-1 py-3.5 px-4 rounded-2xl bg-white border-4 border-[#2D3436] font-black text-sm text-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:bg-[#2D3436] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>返回上一步</span>
                  </button>

                  <button
                    onClick={handleRestart}
                    className="flex-1 py-3.5 px-4 rounded-2xl bg-[#FF8B13] border-4 border-[#2D3436] font-black text-sm text-white shadow-[4px_4px_0px_#2D3436] hover:bg-[#2D3436] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>🔄 重新測驗</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
