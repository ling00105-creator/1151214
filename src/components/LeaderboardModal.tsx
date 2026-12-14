import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Clock, User, Award, Plus, Check } from 'lucide-react';
import { Language, LeaderboardEntry, CharacterId } from '../types';
import { i18n, getText } from '../data/i18n';
import { CHARACTERS } from '../data/gameData';
import { soundManager } from '../utils/soundManager';

interface Props {
  language: Language;
  leaderboardEntries: LeaderboardEntry[];
  currentScore: number;
  currentStars: number;
  selectedCharacterId: CharacterId;
  onAddEntry: (playerName: string) => void;
  onClose: () => void;
}

export const LeaderboardModal: React.FC<Props> = ({
  language,
  leaderboardEntries,
  currentScore,
  currentStars,
  selectedCharacterId,
  onAddEntry,
  onClose,
}) => {
  const [playerName, setPlayerName] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim() || hasSubmitted) return;

    soundManager.playUnlock();
    onAddEntry(playerName.trim());
    setHasSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col my-auto max-h-[85vh]"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-amber-500 to-amber-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black">{i18n.leaderboard[language]}</h3>
              <p className="text-xs text-amber-100 font-medium">Top Tax Masters</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 text-white flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Form to submit current score */}
        <div className="p-4 bg-amber-50/80 border-b border-amber-200/80">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2">
            <div className="flex-1 w-full">
              <label className="text-[11px] font-bold text-amber-900 block mb-1">
                {i18n.enterYourName[language]} (Current Score: {currentScore} pts)
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Ex: 智慧稅務俠"
                disabled={hasSubmitted}
                maxLength={16}
                className="w-full px-3 py-2 rounded-xl bg-white border border-amber-300 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:bg-slate-100"
              />
            </div>
            <button
              type="submit"
              disabled={!playerName.trim() || hasSubmitted}
              className="w-full sm:w-auto px-4 py-2 mt-4 sm:mt-0 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1 shrink-0"
            >
              {hasSubmitted ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{hasSubmitted ? 'Saved!' : i18n.submitScore[language]}</span>
            </button>
          </form>
        </div>

        {/* Entries List */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {leaderboardEntries.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              尚無排行榜紀錄，快來登錄第一個高分吧！
            </div>
          ) : (
            leaderboardEntries.map((entry, idx) => {
              const char = CHARACTERS.find((c) => c.id === entry.characterId) || CHARACTERS[0];

              return (
                <div
                  key={entry.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 text-xs font-semibold ${
                    idx === 0
                      ? 'bg-amber-50/60 border-amber-300 text-amber-950'
                      : idx === 1
                      ? 'bg-slate-50 border-slate-300 text-slate-900'
                      : idx === 2
                      ? 'bg-orange-50/50 border-orange-200 text-orange-950'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-xs ${
                      idx === 0 ? 'bg-amber-400 text-white' : idx === 1 ? 'bg-slate-400 text-white' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {idx + 1}
                    </span>
                    <span className="text-base">
                      {entry.characterId === 'rabbit' && '🐒'}
                      {entry.characterId === 'bear' && '🐻'}
                      {entry.characterId === 'dog' && '🐶'}
                      {entry.characterId === 'taxOfficer' && '⚖️'}
                    </span>
                    <div>
                      <span className="font-bold block text-slate-900">{entry.playerName}</span>
                      <span className="text-[10px] text-slate-400">{entry.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{entry.totalStars}</span>
                    </div>
                    <div className="font-black text-indigo-600 text-sm">
                      {entry.totalScore} pts
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </motion.div>
    </div>
  );
};
