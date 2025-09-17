import React from 'react';
import SportMedals from '../SportMedals/SportMedals';
import CasinoMedals from '../CasinoMedals/CasinoMedals';
import styles from './styles.module.scss';

const AchievementSection: React.FC = () => {
  return (
    <div className={styles.achievementWrapper}>
      <SportMedals />
      <CasinoMedals />
    </div>
  );
};

export default AchievementSection;