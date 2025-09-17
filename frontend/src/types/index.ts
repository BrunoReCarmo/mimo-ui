// Type definitions for ProfileDrawer components

export interface User {
  name: string;
  handle: string;
  email: string;
  balance: string;
  level: string;
  memberSince: string;
  followers: number;
  following: number;
}

export interface LoyaltyData {
  tierName: string;
  progress: string;
  percentage: number;
  avatar: string;
}

export interface NotificationData {
  title: string;
  latestMessage: string;
  timestamp: string;
  count: number;
}

export interface QuickAction {
  label: string;
  icon: string;
  badge?: string;
}

export interface MenuItem {
  label: string;
  icon: string;
}

export interface SportMedal {
  title: string;
  progress?: number;
  milestones?: number;
  type: 'progress' | 'milestones';
}

export interface CasinoMedal {
  multiplier: string;
}

export interface CasinoAction {
  label: string;
  icon: string;
}

export interface CasinoGame {
  name: string;
  icon: string;
}

export interface MockData {
  loyalty: LoyaltyData;
  notifications: NotificationData;
  quickActions: QuickAction[];
  menuSections: MenuItem[][];
  casinoActions: CasinoAction[];
  casinoGames: CasinoGame[];
  user: User;
  sportMedals: SportMedal[];
  casinoMedals: CasinoMedal[];
}