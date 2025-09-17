import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faLock, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const SportMedals: React.FC = () => {
  return (
    <div className={styles.achievementSection}>
      <div className={styles.sectionHeader}>
        <span className={styles.achievementTitle}>Sport medals</span>
      </div>
      <div className={styles.achievementContainer}>
        {mockData.sportMedals.map((medal, index) => (
          <div key={index} className={styles.sportMedalCard}>
            <div className={styles.medalImageWrapper}>
              <div className={styles.medalIcon}>
                <FontAwesomeIcon icon={faTrophy} size="2x" />
              </div>
              <div className={styles.medalStatus}>
                <FontAwesomeIcon icon={faLock} size="sm" />
              </div>
            </div>
            <p className={styles.medalTitle}>{medal.title}</p>
            {medal.type === 'progress' ? (
              <div className={styles.progressBarContainer}>
                <div 
                  className={styles.progressBar} 
                  style={{ width: `${medal.progress}%` }}
                />
              </div>
            ) : (
              <div className={styles.milestonesContainer}>
                {[...Array(medal.milestones)].map((_, i) => (
                  <div key={i} className={styles.milestoneCircle}>
                    <FontAwesomeIcon icon={faCheckCircle} size="sm" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SportMedals;