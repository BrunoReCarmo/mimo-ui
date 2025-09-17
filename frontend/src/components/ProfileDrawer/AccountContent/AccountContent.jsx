import React from 'react';
import LoyaltyCard from '../LoyaltyCard/LoyaltyCard';
import NotificationWidget from '../NotificationWidget/NotificationWidget';
import QuickActions from '../QuickActions/QuickActions';
import MenuSections from '../MenuSections/MenuSections';
import styles from './AccountContent.module.scss';

const AccountContent = () => {
  return (
    <div className={styles.tabContent}>
      <LoyaltyCard />
      <NotificationWidget />
      <QuickActions />
      <MenuSections />
    </div>
  );
};

export default AccountContent;