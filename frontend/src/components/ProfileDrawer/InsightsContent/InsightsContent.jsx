import React from 'react';
import PerformanceCard from '../PerformanceCard/PerformanceCard';
import AchievementSection from '../AchievementSection/AchievementSection';
import styles from './InsightsContent.module.scss';

const InsightsContent = () => {
  return (
    <div className={styles.insightsContent}>
      <PerformanceCard />
      <AchievementSection />
    </div>
  );
};

export default InsightsContent;