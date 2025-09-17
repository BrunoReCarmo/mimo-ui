import React from 'react';
import { UserCircle } from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './ProfileHeader.module.scss';

const ProfileHeader = () => {
  return (
    <div className={styles.profileHeader}>
      <div className={styles.avatarSection}>
        <div className={styles.avatarContainer}>
          <button className={styles.avatarEditBtn}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path 
                d="M7.875 3.79165L10.2083 6.12498M2.33333 11.6667H4.66666L10.7917 5.54168C11.1011 5.23226 11.2749 4.8126 11.2749 4.37501C11.2749 3.93743 11.1011 3.51777 10.7917 3.20835C10.4822 2.89893 10.0626 2.7251 9.625 2.7251C9.18741 2.7251 8.76775 2.89893 8.45833 3.20835L2.33333 9.33335V11.6667Z" 
                stroke="white" 
                strokeWidth="1.16667" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className={styles.avatar}>
            <UserCircle size={60} />
          </div>
        </div>
        
        <div className={styles.connections}>
          <button className={styles.followBlock}>
            <h3 className={styles.followTotal}>0</h3>
            <p className={styles.followTitle}>followers</p>
          </button>
          <button className={styles.followBlock}>
            <h3 className={styles.followTotal}>0</h3>
            <p className={styles.followTitle}>following</p>
          </button>
        </div>
      </div>
      
      <p className={styles.userName}>{mockData.user.name}</p>
      <p className={styles.userHandle}>@{mockData.user.handle}</p>
    </div>
  );
};

export default ProfileHeader;