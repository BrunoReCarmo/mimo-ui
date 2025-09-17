import React from 'react';
import LoyaltyCard from '../LoyaltyCard/LoyaltyCard';
import NotificationWidget from '../NotificationWidget/NotificationWidget';
import QuickActions from '../QuickActions/QuickActions';
import MenuSections from '../MenuSections/MenuSections';
import styles from './styles.module.scss';

const AccountContent: React.FC = () => {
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