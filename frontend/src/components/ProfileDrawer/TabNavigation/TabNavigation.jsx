import React from 'react';
import { User, UserCircle, Gamepad2 } from 'lucide-react';
import styles from './TabNavigation.module.scss';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'profile', label: 'Profile', icon: UserCircle },
    { id: 'casino', label: 'Casino', icon: Gamepad2 }
  ];

  return (
    <div className={styles.tabContainer}>
      <div className={styles.tabTrack}>
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
              onClick={() => onTabChange(tab.id)}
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
          left: `${tabs.findIndex(tab => tab.id === activeTab) * 33.33}%`,
          width: '33.33%'
        }}
      />
    </div>
  );
};

export default TabNavigation;