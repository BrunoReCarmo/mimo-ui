import React from 'react';
import styles from './styles.module.scss';

const BetsContent: React.FC = () => {
  return (
    <div className={styles.betsContent}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Betting History</h3>
        <p className={styles.placeholder}>Your betting history will appear here...</p>
      </div>
    </div>
  );
};

export default BetsContent;