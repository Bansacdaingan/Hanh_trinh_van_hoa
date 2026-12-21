export type EthnicGroupId =
  | 'xo-dang'
  | 'ba-na'
  | 'gie-trieng'
  | 'brau'
  | 'ro-mam'
  | 'hre'
  | 'gia-rai';

export type ContentProvenanceType =
  | 'Tư liệu lịch sử'
  | 'Thông tin nghiên cứu'
  | 'Nội dung giới thiệu'
  | 'Nội dung mô phỏng trò chơi';

export type CulturalCategoryKey =
  | 'costumeAndBrocade'
  | 'architecture'
  | 'musicAndInstruments'
  | 'festivals'
  | 'crafts'
  | 'cuisine'
  | 'oralHistoryAndHeritage';

export interface CulturalSectionEntry {
  title: string;
  summary: string;
  details: string[];
  keyTerms: string[];
  provenance: ContentProvenanceType;
  sourceCitation: string;
}

export interface EthnicGroupProfile {
  id: EthnicGroupId;
  name: string;
  autonym: string;
  subgroups: string[];
  languageFamily: string;
  primaryLocalities: string[];
  accentHex: string;
  secondaryHex: string;
  patternMotif: 'diamond-zig' | 'sunburst-star' | 'turtle-chevron' | 'river-wave' | 'minimal-stripe' | 'lang-teng-eye' | 'terraced-step';
  patternName: string;
  patternMeaning: string;
  architectureType: 'nha-rong-xo-dang' | 'nha-rong-ba-na' | 'nha-rong-gie-trieng' | 'nha-rong-brau' | 'nha-rong-ro-mam' | 'nha-san-hre' | 'nha-dai-gia-rai';
  architectureLabel: string;
  signatureInstrument: {
    name: string;
    soundProfile: EthnicGroupId;
    description: string;
  };
  shortSummary: string;
  heroImage: string;
  heroImageCaption: string;
  sections: Record<CulturalCategoryKey, CulturalSectionEntry>;
}

export type SpecialtyIconType =
  | 'hong-dang-sam'
  | 'ruou-can-gao'
  | 'sam-ngoc-linh-caphe'
  | 'ca-tam-gung'
  | 'mang-macca'
  | 'mat-ong-nep'
  | 'gao-duoc-lieu'
  | 'ca-com-ho';

export interface LocalityData {
  id: string;
  chapterNumber: number;
  name: string;
  mapLabel?: string;
  mapSubLabel?: string;
  recognizedSpecialty: {
    name: string;
    badgeLabel: string;
    iconType: SpecialtyIconType;
    certificationNote: string;
  };
  administrativeNote: string;
  subRegionLabel: string;
  elevationOrTerrain: string;
  ethnicGroups: EthnicGroupId[];
  primaryEthnicGroup: EthnicGroupId;
  svgPath: string;
  labelX: number;
  labelY: number;
  mapColor: string;
  highlightColor: string;
  shortDescription: string;
  culturalHighlights: string[];
  culturalStoryTitle: string;
  culturalStory: string;
  image: string;
  imageCaption: string;
  sourceNote: string;
}

export type QuestionType =
  | 'pattern'
  | 'architecture'
  | 'instrument'
  | 'music'
  | 'festival'
  | 'craft'
  | 'cuisine'
  | 'history'
  | 'wedding'
  | 'scenario';

export type QuestionDifficultyTier = 'hieu-biet' | 'con-dan' | 'bac-thay';

export interface QuestionTierMeta {
  id: QuestionDifficultyTier;
  order: 1 | 2 | 3;
  name: string;
  levelLabel: string;
  questionCount: number;
  pointsPerQuestion: number;
  description: string;
  accentHex: string;
}

export interface NativeTermNote {
  term: string;
  language: string;
  meaning: string;
  showWithPrompt?: boolean;
}

export interface GameQuestion {
  id: string;
  localityId: string;
  difficultyTier?: QuestionDifficultyTier;
  type: QuestionType;
  typeLabel: string;
  prompt: string;
  contextNote?: string;
  nativeTerms?: NativeTermNote[];
  visualAid?: {
    kind: 'pattern' | 'architecture' | 'instrument';
    ethnicId: EthnicGroupId;
    caption: string;
    imageUrl?: string;
  };
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceCitation: string;
  provenance: ContentProvenanceType;
  points: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  conditionLabel: string;
  accentHex: string;
}

export interface PlayerProgress {
  score: number;
  unlockedLocalityIds: string[];
  completedLocalityIds: string[];
  chapterBestScores: Record<string, number>;
  answeredCorrectIds: string[];
  unlockedAchievementIds: string[];
  totalAttempts: number;
  tieredBestScore?: number;
  tieredCorrectIds?: string[];
  campfireBestScore?: number;
}

export interface UserAccount {
  id: string;
  username: string | null;
  displayName: string;
  ethnicId: EthnicGroupId;
  customTitle: string;
  isGuest: boolean;
  score: number;
  completedChapters: number;
  villageStreak: number;
  lastStreakDate: string | null;
  lastPlayAt: number;
  litToday: boolean;
  streakExtinguished?: boolean;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  displayName: string;
  ethnicId: EthnicGroupId;
  customTitle: string;
  score: number;
  completedChapters: number;
  villageStreak: number;
  isGuest: boolean;
  updatedAt: number;
}

export interface TopAnnouncement {
  leader: LeaderboardEntry;
  previousLeaderName: string | null;
  announcedAt: number;
  message: string;
}

export interface ArchiveItem {
  id: string;
  accessionCode: string;
  title: string;
  category: 'Kiến trúc' | 'Thổ cẩm' | 'Âm nhạc' | 'Lễ hội' | 'Thủ công';
  ethnicGroupIds: EthnicGroupId[];
  provenance: ContentProvenanceType;
  localityName: string;
  image: string;
  description: string;
  sourceCitation: string;
}
