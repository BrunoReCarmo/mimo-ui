import React from 'react';
import SportMedals from '../SportMedals/SportMedals';
import CasinoMedals from '../CasinoMedals/CasinoMedals';
import styles from './AchievementSection.module.scss';

const AchievementSection = () => {
  return (
    <div className={styles.achievementWrapper}>
      <SportMedals />
      <CasinoMedals />
    </div>
  );
};

export default AchievementSection;