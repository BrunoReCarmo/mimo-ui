import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGamepad, 
  faTrophy, 
  faCrown, 
  faGift,
  faChevronRight
} from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const CasinoContent: React.FC = () => {
  const getActionIcon = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      liveCasino: faGamepad,
      hotGames: faTrophy,
      newLive: faCrown,
      offers: faGift,
      casino: faGamepad,
      newGames: faTrophy,
      crash: faTrophy,
      scratch: faCrown
    };
    
    return iconMap[iconName] || faGamepad;
  };

  return (
    <div className={styles.tabContent}>
      <div className={styles.section}>
        <div className={styles.actionGrid}>
          {mockData.casinoActions.map((action, index) => (
            <button key={index} className={styles.actionItem}>
              <div className={styles.actionIcon}>
                <FontAwesomeIcon icon={getActionIcon(action.icon)} size="lg" />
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
                  <FontAwesomeIcon icon={faGamepad} size="lg" />
                </div>
                <span className={styles.menuText}>{game.name}</span>
                <div className={styles.arrow}>
                  <FontAwesomeIcon icon={faChevronRight} />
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