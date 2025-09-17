import React from 'react';
import { Gamepad2, Trophy, Crown, Gift } from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './CasinoContent.module.scss';

const CasinoContent = () => {
  const getActionIcon = (iconName) => {
    const iconMap = {
      liveCasino: <Gamepad2 size={24} />,
      hotGames: <Trophy size={24} />,
      newLive: <Crown size={24} />,
      offers: <Gift size={24} />,
      casino: <Gamepad2 size={24} />,
      newGames: <Trophy size={24} />,
      crash: <Trophy size={24} />,
      scratch: <Crown size={24} />
    };
    
    return iconMap[iconName] || <Gamepad2 size={24} />;
  };

  return (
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
                <div className={styles.arrow}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor"/>
                  </svg>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CasinoContent;