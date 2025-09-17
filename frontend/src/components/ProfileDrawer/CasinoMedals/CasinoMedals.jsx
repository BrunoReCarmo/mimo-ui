import React from 'react';
import { Gamepad2, Lock, Crown } from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './CasinoMedals.module.scss';

const CasinoMedals = () => {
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
                <Gamepad2 size={24} />
              </div>
              <span className={styles.medalMultiplier}>{medal.multiplier}</span>
              <div className={styles.medalStatus}>
                <Lock size={16} />
              </div>
              <div className={styles.casinoIcon}>
                <Crown size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CasinoMedals;