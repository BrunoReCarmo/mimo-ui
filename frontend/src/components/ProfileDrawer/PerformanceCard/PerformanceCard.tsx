import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import styles from './styles.module.scss';

const PerformanceCard: React.FC = () => {
  return (
    <div className={styles.performanceSection}>
      <div className={styles.performanceCard}>
        <div className={styles.performanceContent}>
          <div className={styles.cardTopLine}>
            <span className={styles.cardTitle}>🎰 Highest casino wins</span>
          </div>
          <div className={styles.cardBottomLine}>
            <span className={styles.cardMetric}>x1.4</span>
            <FontAwesomeIcon icon={faChevronRight} size="sm" className={styles.cardArrow} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCard;