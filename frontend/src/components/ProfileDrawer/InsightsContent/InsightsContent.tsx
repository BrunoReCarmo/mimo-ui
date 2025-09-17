import React from 'react';
import PerformanceCard from '../PerformanceCard/PerformanceCard.tsx';
import AchievementSection from '../AchievementSection/AchievementSection.tsx';
import styles from './styles.module.scss';

const InsightsContent: React.FC = () => {
  return (
    <div className={styles.insightsContent}>
      <PerformanceCard />
      <AchievementSection />
    </div>
  );
};

export default InsightsContent;