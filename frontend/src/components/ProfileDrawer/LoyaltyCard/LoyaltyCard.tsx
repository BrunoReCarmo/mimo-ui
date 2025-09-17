import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCrown } from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const LoyaltyCard: React.FC = () => {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Loyalty</h3>
      <div className={styles.loyaltyCard}>
        <div className={styles.loyaltyContent}>
          <div className={styles.loyaltyImage}>
            <div className={styles.avatarPlaceholder}>
              <FontAwesomeIcon icon={faCrown} size="2x" />
            </div>
          </div>
          <div className={styles.loyaltyDetails}>
            <p className={styles.tierName}>{mockData.loyalty.tierName}</p>
            <p className={styles.tierProgress}>{mockData.loyalty.progress}</p>
          </div>
          <div className={styles.progressContainer}>
            <div className={styles.circularProgress}>
              <svg className={styles.progressCircle}>
                <circle cx="50%" cy="50%" r="21.5" stroke="#E6E6E6" strokeWidth="5" fill="none" />
                <circle 
                  cx="50%" 
                  cy="50%" 
                  r="21.5" 
                  stroke="#A46628" 
                  strokeWidth="5" 
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${135.088 * (mockData.loyalty.percentage / 100)} 135.088`}
                  strokeDashoffset="0"
                  transform="rotate(-90 24 24)"
                />
              </svg>
              <span className={styles.progressText}>{mockData.loyalty.percentage}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCard;