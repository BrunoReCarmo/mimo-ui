import React from 'react';
import { ChevronRight } from 'lucide-react';
import styles from './PerformanceCard.module.scss';

const PerformanceCard = () => {
  return (
    <div className={styles.performanceSection}>
      <div className={styles.performanceCard}>
        <div className={styles.performanceContent}>
          <div className={styles.cardTopLine}>
            <span className={styles.cardTitle}>🎰 Highest casino wins</span>
          </div>
          <div className={styles.cardBottomLine}>
            <span className={styles.cardMetric}>x1.4</span>
            <ChevronRight size={14} className={styles.cardArrow} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCard;