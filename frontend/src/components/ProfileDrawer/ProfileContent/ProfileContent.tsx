import React, { useState } from 'react';
import ProfileHeader from '../ProfileHeader/ProfileHeader';
import SubTabNavigation from '../SubTabNavigation/SubTabNavigation';
import InsightsContent from '../InsightsContent/InsightsContent';
import BetsContent from '../BetsContent/BetsContent';
import styles from './styles.module.scss';

const ProfileContent: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<string>('insights');
  
  return (
    <div className={styles.tabContent}>
      <ProfileHeader />
      <SubTabNavigation 
        activeSubTab={activeSubTab} 
        onSubTabChange={setActiveSubTab} 
      />
      {activeSubTab === 'insights' ? <InsightsContent /> : <BetsContent />}
    </div>
  );
};

export default ProfileContent;