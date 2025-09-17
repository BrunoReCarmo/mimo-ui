import React from 'react';
import SportMedals from '../SportMedals/SportMedals.tsx';
import CasinoMedals from '../CasinoMedals/CasinoMedals.tsx';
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