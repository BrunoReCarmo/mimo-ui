import React from 'react';
import styles from './styles.module.scss';

const LeaderboardSection: React.FC = () => {
  return (
    <div className={styles.section}>
      <ul className={styles.menuList}>
        <li className={styles.menuItem}>
          <div className={styles.leaderboardItem}>
            <span className={styles.menuText}>Asia Cup Leaderboard</span>
            <p className={styles.timerLabel}></p>
            <button className={styles.optInBtn}>
              Opt In
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default LeaderboardSection;