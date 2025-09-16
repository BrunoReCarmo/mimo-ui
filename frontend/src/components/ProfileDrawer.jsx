import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  User, 
  UserCircle, 
  Trophy, 
  Gamepad2,
  CreditCard,
  Banknote,
  Bitcoin,
  X,
  Wallet,
  History,
  Bell,
  Gift,
  Crown,
  Smartphone,
  Shield,
  Settings,
  Lock,
  Globe,
  MessageCircle,
  LogOut,
  ChevronRight,
  Target
} from 'lucide-react';
import styles from './ProfileDrawer.module.scss';
import { mockData } from '../data/mock';

const ProfileDrawer = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'profile', label: 'Profile', icon: UserCircle },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'casino', label: 'Casino', icon: Gamepad2 }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <AccountContent />;
      case 'profile':
        return <ProfileContent />;
      case 'sports':
        return <SportsContent />;
      case 'casino':
        return <CasinoContent />;
      default:
        return <AccountContent />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <div className={styles.drawer}>
        <div className={styles.header}>
          <div className={styles.tabContainer}>
            <div className={styles.tabTrack}>
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <IconComponent size={24} />
                    <span className={styles.tabLabel}>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <div 
              className={styles.selector}
              style={{
                left: `${tabs.findIndex(tab => tab.id === activeTab) * 25}%`,
                width: '25%'
              }}
            />
          </div>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className={styles.content}>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

const AccountContent = () => {
  return (
    <div className={styles.tabContent}>
      {/* Loyalty Section */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Loyalty</h3>
        <Card className={styles.loyaltyCard}>
          <CardContent className={styles.loyaltyContent}>
            <div className={styles.loyaltyImage}>
              <div className={styles.avatarPlaceholder}>
                <Crown size={32} />
              </div>
            </div>
            <div className={styles.loyaltyDetails}>
              <p className={styles.tierName}>{mockData.loyalty.tierName}</p>
              <p className={styles.tierProgress}>{mockData.loyalty.progress}</p>
            </div>
            <div className={styles.progressContainer}>
              <div className={styles.circularProgress}>
                <svg className={styles.progressCircle}>
                  <circle cx="50%" cy="50%" r="21.5" stroke="#E6E6E6" strokeWidth="5" fill="none" />
                  <circle 
                    cx="50%" 
                    cy="50%" 
                    r="21.5" 
                    stroke="#A46628" 
                    strokeWidth="5" 
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${135.088 * (mockData.loyalty.percentage / 100)} 135.088`}
                    strokeDashoffset="0"
                    transform="rotate(-90 24 24)"
                  />
                </svg>
                <span className={styles.progressText}>{mockData.loyalty.percentage}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications */}
      <div className={styles.section}>
        <Card className={styles.notificationCard}>
          <CardContent className={styles.notificationContent}>
            <Bell size={36} className={styles.notificationIcon} />
            <div className={styles.notificationDetails}>
              <p className={styles.notificationTitle}>Notifications center</p>
              <div className={styles.messageWrapper}>
                <span className={styles.message}>{mockData.notifications.latestMessage}</span>
                <span className={styles.timestamp}>{mockData.notifications.timestamp}</span>
              </div>
            </div>
            <Badge variant="secondary" className={styles.notificationCount}>
              {mockData.notifications.count}
            </Badge>
            <ChevronRight size={20} className={styles.arrow} />
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions Grid */}
      <div className={styles.section}>
        <div className={styles.actionGrid}>
          {mockData.quickActions.map((action, index) => (
            <button key={index} className={styles.actionItem}>
              <div className={styles.actionIcon}>
                {getActionIcon(action.icon)}
              </div>
              <span className={styles.actionText}>{action.label}</span>
              {action.badge && (
                <Badge variant="destructive" className={styles.actionBadge}>
                  {action.badge}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Lists */}
      {mockData.menuSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className={styles.section}>
          <ul className={styles.menuList}>
            {section.map((item, itemIndex) => (
              <li key={itemIndex} className={styles.menuItem}>
                <button className={styles.menuLink}>
                  <div className={styles.menuIcon}>
                    {getActionIcon(item.icon)}
                  </div>
                  <span className={styles.menuText}>{item.label}</span>
                  <ChevronRight size={20} className={styles.arrow} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Special Leaderboard Section */}
      <div className={styles.section}>
        <ul className={styles.menuList}>
          <li className={styles.menuItem}>
            <div className={styles.leaderboardItem}>
              <span className={styles.menuText}>Asia Cup Leaderboard</span>
              <p className={styles.timerLabel}></p>
              <Button variant="default" size="sm" className={styles.optInBtn}>
                Opt In
              </Button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

const ProfileContent = () => {
  const [activeSubTab, setActiveSubTab] = useState('insights');
  
  return (
    <div className={styles.tabContent}>
      {/* Profile Header */}
      <div className={styles.profileHeader}>
        <div className={styles.avatarSection}>
          <div className={styles.avatarContainer}>
            <button className={styles.avatarEditBtn}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path 
                  d="M7.875 3.79165L10.2083 6.12498M2.33333 11.6667H4.66666L10.7917 5.54168C11.1011 5.23226 11.2749 4.8126 11.2749 4.37501C11.2749 3.93743 11.1011 3.51777 10.7917 3.20835C10.4822 2.89893 10.0626 2.7251 9.625 2.7251C9.18741 2.7251 8.76775 2.89893 8.45833 3.20835L2.33333 9.33335V11.6667Z" 
                  stroke="white" 
                  strokeWidth="1.16667" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className={styles.avatar}>
              <UserCircle size={60} />
            </div>
          </div>
          
          <div className={styles.connections}>
            <button className={styles.followBlock}>
              <h3 className={styles.followTotal}>0</h3>
              <p className={styles.followTitle}>followers</p>
            </button>
            <button className={styles.followBlock}>
              <h3 className={styles.followTotal}>0</h3>
              <p className={styles.followTitle}>following</p>
            </button>
          </div>
        </div>
        
        <p className={styles.userName}>{mockData.user.name}</p>
        <p className={styles.userHandle}>@{mockData.user.handle}</p>
      </div>

      {/* Sub Tabs */}
      <div className={styles.subTabContainer}>
        <button
          className={`${styles.subTab} ${activeSubTab === 'insights' ? styles.activeSubTab : ''}`}
          onClick={() => setActiveSubTab('insights')}
        >
          <span className={styles.subTabText}>Insights</span>
        </button>
        <button
          className={`${styles.subTab} ${activeSubTab === 'bets' ? styles.activeSubTab : ''}`}
          onClick={() => setActiveSubTab('bets')}
        >
          <span className={styles.subTabText}>Bets</span>
        </button>
        <div 
          className={styles.subTabSelector}
          style={{
            left: activeSubTab === 'insights' ? '16.5px' : '92.5px',
            width: '76px'
          }}
        />
      </div>

      {/* Sub Tab Content */}
      {activeSubTab === 'insights' ? <InsightsContent /> : <BetsContent />}
    </div>
  );
};

const SportsContent = () => (
  <div className={styles.tabContent}>
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Sports Betting</h3>
      <p className={styles.placeholder}>Sports content coming soon...</p>
    </div>
  </div>
);

const CasinoContent = () => (
  <div className={styles.tabContent}>
    <div className={styles.section}>
      <div className={styles.actionGrid}>
        {mockData.casinoActions.map((action, index) => (
          <button key={index} className={styles.actionItem}>
            <div className={styles.actionIcon}>
              {getActionIcon(action.icon)}
            </div>
            <span className={styles.actionText}>{action.label}</span>
          </button>
        ))}
      </div>
    </div>

    <div className={styles.section}>
      <ul className={styles.menuList}>
        {mockData.casinoGames.map((game, index) => (
          <li key={index} className={styles.menuItem}>
            <button className={styles.menuLink}>
              <div className={styles.menuIcon}>
                <Gamepad2 size={24} />
              </div>
              <span className={styles.menuText}>{game.name}</span>
              <ChevronRight size={20} className={styles.arrow} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const getActionIcon = (iconName) => {
  const iconMap = {
    deposit: <CreditCard size={24} />,
    withdraw: <Banknote size={24} />,
    crypto: <Bitcoin size={24} />,
    cancel: <X size={24} />,
    bets: <Target size={24} />,
    history: <History size={24} />,
    transactions: <Wallet size={24} />,
    missions: <Target size={24} />,
    bonuses: <Gift size={24} />,
    marketplace: <Crown size={24} />,
    loyalty: <Crown size={24} />,
    promotions: <Gift size={24} />,
    vip: <Crown size={24} />,
    app: <Smartphone size={24} />,
    account: <User size={24} />,
    privacy: <Shield size={24} />,
    password: <Lock size={24} />,
    language: <Globe size={24} />,
    support: <MessageCircle size={24} />,
    logout: <LogOut size={24} />,
    liveCasino: <Gamepad2 size={24} />,
    hotGames: <Trophy size={24} />,
    newLive: <Crown size={24} />,
    offers: <Gift size={24} />,
    casino: <Gamepad2 size={24} />,
    newGames: <Trophy size={24} />,
    crash: <Target size={24} />,
    scratch: <Crown size={24} />
  };
  
  return iconMap[iconName] || <Settings size={24} />;
};

export default ProfileDrawer;