import React from 'react';
import { Trophy, Lock } from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './SportMedals.module.scss';

const SportMedals = () => {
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
                <Trophy size={32} />
              </div>
              <div className={styles.medalStatus}>
                <Lock size={16} />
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
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                      <path 
                        d="M10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0ZM13.0893 7.74416C12.9458 7.60068 12.7549 7.51449 12.5524 7.50175L9.16669 10.4875L8.08919 9.41083C7.85051 9.21737 7.65033 9.15585 7.44786 9.16862C7.24539 9.18139 7.05453 9.26759 6.91107 9.41104C6.76762 9.5545 6.68142 9.74536 6.66865 9.94783L8.57752 12.2558C8.802 12.4384 8.98171 12.4999 9.16669 12.4999C9.35166 12.4999 9.53138 12.4384 9.67752 12.325L13.0892 8.92249C13.2827 8.68382 13.3443 8.48361 13.3316 8.28109C13.3189 8.07857 13.2327 7.88765 13.0893 7.74416Z" 
                        fill="var(--CheckMarkUnachievedPrimary)"
                      />
                    </svg>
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