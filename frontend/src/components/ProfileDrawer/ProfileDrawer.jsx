import React, { useState } from 'react';
import { X } from 'lucide-react';
import TabNavigation from './TabNavigation/TabNavigation';
import AccountContent from './AccountContent/AccountContent';
import ProfileContent from './ProfileContent/ProfileContent';
import CasinoContent from './CasinoContent/CasinoContent';
import styles from './ProfileDrawer.module.scss';

const ProfileDrawer = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('account');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <AccountContent />;
      case 'profile':
        return <ProfileContent />;
      case 'casino':
        return <CasinoContent />;
      default:
        return <AccountContent />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <div className={styles.drawer}>
        <div className={styles.header}>
          <TabNavigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />
          <button className={styles.closeButton} onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className={styles.content}>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ProfileDrawer;