import React from 'react';
import styles from './styles.module.scss';

interface SubTabNavigationProps {
  activeSubTab: string;
  onSubTabChange: (subTab: string) => void;
}

const SubTabNavigation: React.FC<SubTabNavigationProps> = ({ activeSubTab, onSubTabChange }) => {
  return (
    <div className={styles.subTabContainer}>
      <button
        className={`${styles.subTab} ${activeSubTab === 'insights' ? styles.activeSubTab : ''}`}
        onClick={() => onSubTabChange('insights')}
      >
        <span className={styles.subTabText}>Insights</span>
      </button>
      <button
        className={`${styles.subTab} ${activeSubTab === 'bets' ? styles.activeSubTab : ''}`}
        onClick={() => onSubTabChange('bets')}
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
  );
};

export default SubTabNavigation;