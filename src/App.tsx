import React, { useState, useEffect } from 'react';
import { Language, CharacterId, PlayerProgress, LeaderboardEntry } from './types';
import { Navbar } from './components/Navbar';
import { CuteTaxAdventureView } from './components/CuteTaxAdventureView';
import { StartLandingScreen } from './components/StartLandingScreen';
import { HouseTaxHealthCheckModal } from './components/HouseTaxHealthCheckModal';
import { CharacterSelectModal } from './components/CharacterSelectModal';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { TestPanelModal } from './components/TestPanelModal';
import { SourceCodeModal } from './components/SourceCodeModal';

const INITIAL_PROGRESS: PlayerProgress = {
  selectedCharacter: 'rabbit',
  playerName: '租稅探險家',
  unlockedStages: [1],
  stageStars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  stageScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  totalScore: 0,
  completedQuestionIds: [],
  unlockedBadges: [],
  playTimeSeconds: 0,
  taxOfficerHelpUsed: 0,
};

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'l1',
    playerName: '納保神射手',
    characterId: 'taxOfficer',
    totalScore: 1280,
    totalStars: 15,
    timeSeconds: 320,
    date: '2026-07-28',
  },
  {
    id: 'l2',
    playerName: '暗光鳥探險家',
    characterId: 'rabbit',
    totalScore: 1150,
    totalStars: 14,
    timeSeconds: 380,
    date: '2026-07-29',
  },
  {
    id: 'l3',
    playerName: '誠實小熊',
    characterId: 'bear',
    totalScore: 980,
    totalStars: 12,
    timeSeconds: 410,
    date: '2026-07-30',
  },
];

export default function App() {
  const [language, setLanguage] = useState<Language>('zh-TW');

  // Player Progress with localStorage persistence
  const [playerProgress, setPlayerProgress] = useState<PlayerProgress>(() => {
    try {
      const saved = localStorage.getItem('tax_quest_progress_v3');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_PROGRESS;
  });

  // Leaderboard with localStorage persistence
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('tax_quest_leaderboard_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_LEADERBOARD;
  });

  // Game view state (Landing / Map)
  const [isGameStarted, setIsGameStarted] = useState(false);

  // Active Modals
  const [showSoundSettings, setShowSoundSettings] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showHouseTaxHealthCheck, setShowHouseTaxHealthCheck] = useState(false);
  const [showCharacterSelect, setShowCharacterSelect] = useState(false);
  const [showTestPanel, setShowTestPanel] = useState(false);
  const [showSourceCode, setShowSourceCode] = useState(false);

  // Sync progress to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('tax_quest_progress_v3', JSON.stringify(playerProgress));
    } catch (e) {
      console.error(e);
    }
  }, [playerProgress]);

  // Sync leaderboard to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('tax_quest_leaderboard_v2', JSON.stringify(leaderboard));
    } catch (e) {
      console.error(e);
    }
  }, [leaderboard]);

  // Total calculated stars
  const totalStars: number = (Object.values(playerProgress.stageStars) as number[]).reduce((a, b) => a + b, 0);

  // Handle stage completion
  const handleFinishStage = (stageId: number, score: number, stars: number) => {
    setPlayerProgress((prev) => {
      const newScores = { ...prev.stageScores, [stageId]: Math.max(prev.stageScores[stageId] || 0, score) };
      const newStars = { ...prev.stageStars, [stageId]: Math.max(prev.stageStars[stageId] || 0, stars) };

      // Unlock next stage if cleared with at least 1 star
      const nextStageId = stageId + 1;
      const newUnlocked = [...prev.unlockedStages];
      if (stars >= 1 && nextStageId <= 5 && !newUnlocked.includes(nextStageId)) {
        newUnlocked.push(nextStageId);
      }

      const newTotalScore = (Object.values(newScores) as number[]).reduce((a, b) => a + b, 0);

      return {
        ...prev,
        stageScores: newScores,
        stageStars: newStars,
        unlockedStages: newUnlocked,
        totalScore: newTotalScore,
      };
    });
  };

  // Select character
  const handleSelectCharacter = (characterId: CharacterId) => {
    setPlayerProgress((prev) => ({
      ...prev,
      selectedCharacter: characterId,
    }));
  };

  // Add entry to leaderboard
  const handleAddLeaderboardEntry = (name: string) => {
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      playerName: name,
      characterId: playerProgress.selectedCharacter,
      totalScore: playerProgress.totalScore,
      totalStars: totalStars,
      timeSeconds: 240,
      date: new Date().toISOString().split('T')[0],
    };

    setLeaderboard((prev) => {
      const updated = [newEntry, ...prev].sort((a, b) => b.totalScore - a.totalScore);
      return updated.slice(0, 20); // Keep top 20
    });
  };

  // Unlock/Advance stage from health check or quiz events
  const handleAdvanceStage = (stageId: number) => {
    setPlayerProgress((prev) => {
      if (prev.unlockedStages.includes(stageId)) return prev;
      return {
        ...prev,
        unlockedStages: Array.from(new Set([...prev.unlockedStages, stageId])),
      };
    });
  };

  // Unlock all stages (Debug)
  const handleUnlockAllStages = () => {
    setPlayerProgress((prev) => ({
      ...prev,
      unlockedStages: [1, 2, 3, 4, 5],
    }));
  };

  // Reset progress (Debug)
  const handleResetProgress = () => {
    setPlayerProgress(INITIAL_PROGRESS);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1A1A1A] font-sans antialiased flex flex-col selection:bg-amber-300">
      {!isGameStarted ? (
        /* Start Landing Screen: Title "房屋稅率地圖" + Character Circular Avatar Selection + "進入探險" Button */
        <StartLandingScreen
          language={language}
          selectedCharacterId={playerProgress.selectedCharacter}
          onSelectCharacter={handleSelectCharacter}
          onStartAdventure={() => setIsGameStarted(true)}
          onOpenHouseTaxHealthCheck={() => setShowHouseTaxHealthCheck(true)}
          onOpenSourceCode={() => setShowSourceCode(true)}
        />
      ) : (
        /* Main Game Screen with Map & Navbar */
        <>
          {/* Navigation Header */}
          <Navbar
            language={language}
            onLanguageChange={setLanguage}
            selectedCharacterId={playerProgress.selectedCharacter}
            onOpenSoundSettings={() => setShowSoundSettings(true)}
            onOpenHouseTaxHealthCheck={() => setShowHouseTaxHealthCheck(true)}
            onOpenCharacterSelect={() => setShowCharacterSelect(true)}
            onOpenTestPanel={() => setShowTestPanel(true)}
            onOpenSourceCode={() => setShowSourceCode(true)}
            onGoHome={() => setIsGameStarted(false)}
          />

          {/* Main Cute Tax Adventure View */}
          <main className="flex-1 w-full flex flex-col">
            <CuteTaxAdventureView
              language={language}
              selectedCharacterId={playerProgress.selectedCharacter}
              onOpenCharacterSelect={() => setShowCharacterSelect(true)}
              onGoHome={() => setIsGameStarted(false)}
            />
          </main>
        </>
      )}

      {/* House Tax 2.0 Health Check Decision Tree Modal */}
      {showHouseTaxHealthCheck && (
        <HouseTaxHealthCheckModal
          language={language}
          selectedCharacterId={playerProgress.selectedCharacter}
          onAdvanceStage={handleAdvanceStage}
          onClose={() => setShowHouseTaxHealthCheck(false)}
        />
      )}

      {/* Character Selection Modal */}
      {showCharacterSelect && (
        <CharacterSelectModal
          language={language}
          selectedCharacterId={playerProgress.selectedCharacter}
          onSelectCharacter={handleSelectCharacter}
          onClose={() => setShowCharacterSelect(false)}
        />
      )}

      {/* Audio Settings Modal */}
      {showSoundSettings && (
        <AudioSettingsModal
          language={language}
          onClose={() => setShowSoundSettings(false)}
        />
      )}

      {/* Test / Debug Panel Modal */}
      {showTestPanel && (
        <TestPanelModal
          language={language}
          onUnlockAllStages={handleUnlockAllStages}
          onResetProgress={handleResetProgress}
          onClose={() => setShowTestPanel(false)}
        />
      )}

      {/* Source Code & GitHub Export Modal */}
      {showSourceCode && (
        <SourceCodeModal
          onClose={() => setShowSourceCode(false)}
        />
      )}
    </div>
  );
}
