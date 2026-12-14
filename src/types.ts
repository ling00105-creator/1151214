export type Language = 'zh-TW' | 'en' | 'ja';

export type CharacterId = 'rabbit' | 'bear' | 'dog' | 'taxOfficer';

export interface LocalizedString {
  'zh-TW': string;
  en: string;
  ja: string;
}

export interface CharacterInfo {
  id: CharacterId;
  name: LocalizedString;
  title: LocalizedString;
  bio: LocalizedString;
  perk: LocalizedString;
  color: string;
  bgGradient: string;
  avatarBg: string;
  dialogue: {
    welcome: LocalizedString;
    correct: LocalizedString;
    wrong: LocalizedString;
    victory: LocalizedString;
  };
}

export type QuestionType = 'multiple-choice' | 'sorting' | 'scenario';

export interface SortingOption {
  id: string;
  label: LocalizedString;
  category: 'national' | 'local' | 'deductible' | 'non-deductible';
}

export interface Question {
  id: string;
  stageId: number;
  type: QuestionType;
  title: LocalizedString;
  scenario?: LocalizedString;
  options: {
    id: string;
    text: LocalizedString;
    isCorrect: boolean;
  }[];
  sortingItems?: SortingOption[];
  explanation: LocalizedString;
  taxProtectionTip?: LocalizedString; // Special tip from 納保官
}

export interface Stage {
  id: number;
  name: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  iconName: string;
  xPercent: number; // For map positioning
  yPercent: number;
  themeColor: string;
  bgGradient: string;
  questions: Question[];
  passPoints: number;
}

export interface PlayerProgress {
  selectedCharacter: CharacterId;
  playerName: string;
  unlockedStages: number[];
  stageStars: Record<number, number>; // stageId -> 1..3
  stageScores: Record<number, number>; // stageId -> score
  totalScore: number;
  completedQuestionIds: string[];
  unlockedBadges: string[];
  playTimeSeconds: number;
  taxOfficerHelpUsed: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  characterId: CharacterId;
  totalScore: number;
  totalStars: number;
  timeSeconds: number;
  date: string;
}

export interface Badge {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  icon: string;
  stageId?: number;
}
