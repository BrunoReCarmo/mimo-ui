import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle, faEdit } from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const ProfileHeader: React.FC = () => {
  return (
    <div className={styles.profileHeader}>
      <div className={styles.avatarSection}>
        <div className={styles.avatarContainer}>
          <button className={styles.avatarEditBtn}>
            <FontAwesomeIcon icon={faEdit} size="sm" />
          </button>
          <div className={styles.avatar}>
            <FontAwesomeIcon icon={faUserCircle} size="3x" />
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