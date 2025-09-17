import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGamepad, faLock, faCrown } from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const CasinoMedals: React.FC = () => {
  return (
    <div className={styles.achievementSection}>
      <div className={styles.sectionHeader}>
        <span className={styles.achievementTitle}>Casino medals</span>
      </div>
      <div className={styles.achievementContainer}>
        {mockData.casinoMedals.map((medal, index) => (
          <div key={index} className={styles.casinoMedalCard}>
            <div className={styles.medalImageWrapper}>
              <div className={styles.medalIcon}>
                <FontAwesomeIcon icon={faGamepad} size="lg" />
              </div>
              <span className={styles.medalMultiplier}>{medal.multiplier}</span>
              <div className={styles.medalStatus}>
                <FontAwesomeIcon icon={faLock} size="sm" />
              </div>
              <div className={styles.casinoIcon}>
                <FontAwesomeIcon icon={faCrown} size="xs" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CasinoMedals;