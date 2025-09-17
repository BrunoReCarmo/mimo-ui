// Mock data for Profile Drawer
import { MockData } from '../types';

export const mockData: MockData = {
  loyalty: {
    tierName: "12th Man",
    progress: "Play to unlock level 1",
    percentage: 25,
    avatar: "/placeholder-avatar.png"
  },
  
  notifications: {
    title: "Notifications center",
    latestMessage: "A brand-new challenge awaits you! Tap below to discover your latest mission and start earning rewards!",
    timestamp: "Sep 07",
    count: 2
  },
  
  quickActions: [
    { label: "Deposit", icon: "deposit" },
    { label: "Withdraw", icon: "withdraw" },
    { label: "Buy Crypto", icon: "crypto" },
    { label: "Cancel W/D", icon: "cancel" },
    { label: "My Bets", icon: "bets" },
    { label: "Bets History", icon: "history" },
    { label: "Transactions", icon: "transactions" },
    { label: "Missions", icon: "missions", badge: "3" },
    { label: "My Bonuses", icon: "bonuses" }
  ],
  
  menuSections: [
    [
      { label: "Marketplace", icon: "marketplace" },
      { label: "Discover Loyalty Benefits", icon: "loyalty" },
      { label: "Promotions", icon: "promotions" }
    ],
    [
      { label: "VIP", icon: "vip" },
      { label: "Download 10CRIC's App", icon: "app" }
    ],
    [
      { label: "Account Details", icon: "account" },
      { label: "Privacy Settings", icon: "privacy" },
      { label: "Change Password", icon: "password" },
      { label: "Change Language", icon: "language" },
      { label: "Support Chat", icon: "support" }
    ],
    [
      { label: "Log out", icon: "logout" }
    ]
  ],
  
  casinoActions: [
    { label: "Live Casino", icon: "liveCasino" },
    { label: "Hot at 10CRIC", icon: "hotGames" },
    { label: "New Live", icon: "newLive" },
    { label: "Casino Offers", icon: "offers" },
    { label: "Casino", icon: "casino" },
    { label: "New Games", icon: "newGames" },
    { label: "Crash Games", icon: "crash" },
    { label: "Scratch & Keno", icon: "scratch" }
  ],
  
  casinoGames: [
    { name: "10CRIC Auto Roulette", icon: "casino" },
    { name: "JetX", icon: "crash" },
    { name: "Aviator", icon: "crash" },
    { name: "ChickenX", icon: "crash" }
  ],
  
  user: {
    name: "Testing One",
    handle: "User_4Y5SZz",
    email: "testing.one@example.com",
    balance: "₹12,500.00",
    level: "Silver",
    memberSince: "Jan 2024",
    followers: 0,
    following: 0
  },
  
  sportMedals: [
    { title: "Cricket bets", progress: 15, type: "progress" },
    { title: "Football bets", progress: 15, type: "progress" },
    { title: "Basketball bets", progress: 15, type: "progress" },
    { title: "Consecutive wins", milestones: 3, type: "milestones" },
    { title: "Combo picks", milestones: 4, type: "milestones" }
  ],
  
  casinoMedals: [
    { multiplier: "x25" },
    { multiplier: "x50" },
    { multiplier: "x100" },
    { multiplier: "x50" },
    { multiplier: "x100" },
    { multiplier: "x500" }
  ]
};