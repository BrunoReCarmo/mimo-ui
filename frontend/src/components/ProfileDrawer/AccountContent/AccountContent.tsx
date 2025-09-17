import React from 'react';
import LoyaltyCard from '../LoyaltyCard/LoyaltyCard.tsx';
import NotificationWidget from '../NotificationWidget/NotificationWidget.tsx';
import QuickActions from '../QuickActions/QuickActions.tsx';
import MenuSections from '../MenuSections/MenuSections.tsx';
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