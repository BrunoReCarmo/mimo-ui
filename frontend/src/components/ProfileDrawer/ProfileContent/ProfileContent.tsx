import React, { useState } from 'react';
import ProfileHeader from '../ProfileHeader/ProfileHeader.tsx';
import SubTabNavigation from '../SubTabNavigation/SubTabNavigation.tsx';
import InsightsContent from '../InsightsContent/InsightsContent.tsx';
import BetsContent from '../BetsContent/BetsContent.tsx';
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