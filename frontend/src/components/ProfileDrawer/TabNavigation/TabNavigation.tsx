import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faUserCircle, faGamepad } from '@fortawesome/free-solid-svg-icons';
import styles from './styles.module.scss';

interface Tab {
  id: string;
  label: string;
  icon: any;
}

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs: Tab[] = [
    { id: 'account', label: 'Account', icon: faUser },
    { id: 'profile', label: 'Profile', icon: faUserCircle },
    { id: 'casino', label: 'Casino', icon: faGamepad }
  ];

  return (
    <div className={styles.tabContainer}>
      <div className={styles.tabTrack}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <FontAwesomeIcon icon={tab.icon} size="lg" />
            <span className={styles.tabLabel}>{tab.label}</span>
          </button>
        ))}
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