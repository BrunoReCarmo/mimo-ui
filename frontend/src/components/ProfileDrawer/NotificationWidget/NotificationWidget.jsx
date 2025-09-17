import React from 'react';
import { Bell, ChevronRight } from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './NotificationWidget.module.scss';

const NotificationWidget = () => {
  return (
    <div className={styles.section}>
      <div className={styles.notificationCard}>
        <div className={styles.notificationContent}>
          <Bell size={36} className={styles.notificationIcon} />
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
          <ChevronRight size={20} className={styles.arrow} />
        </div>
      </div>
    </div>
  );
};

export default NotificationWidget;