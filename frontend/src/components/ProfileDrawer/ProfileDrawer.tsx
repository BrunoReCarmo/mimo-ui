import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import TabNavigation from './TabNavigation/TabNavigation.tsx';
import AccountContent from './AccountContent/AccountContent.tsx';
import ProfileContent from './ProfileContent/ProfileContent.tsx';
import CasinoContent from './CasinoContent/CasinoContent.tsx';
import styles from './styles.module.scss';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileDrawer: React.FC<ProfileDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<string>('account');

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
            <FontAwesomeIcon icon={faTimes} size="lg" />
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