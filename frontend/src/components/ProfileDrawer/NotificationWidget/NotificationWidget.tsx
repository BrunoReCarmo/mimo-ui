import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const NotificationWidget: React.FC = () => {
  return (
    <div className={styles.section}>
      <div className={styles.notificationCard}>
        <div className={styles.notificationContent}>
          <FontAwesomeIcon icon={faBell} size="2x" className={styles.notificationIcon} />
          <div className={styles.notificationDetails}>
            <p className={styles.notificationTitle}>Notifications center</p>
            <div className={styles.messageWrapper}>
              <span className={styles.message}>{mockData.notifications.latestMessage}</span>
              <span className={styles.timestamp}>{mockData.notifications.timestamp}</span>
            </div>
          </div>
          <div className={styles.notificationCount}>
            {mockData.notifications.count}
          </div>
          <FontAwesomeIcon icon={faChevronRight} className={styles.arrow} />
        </div>
      </div>
    </div>
  );
};

export default NotificationWidget;