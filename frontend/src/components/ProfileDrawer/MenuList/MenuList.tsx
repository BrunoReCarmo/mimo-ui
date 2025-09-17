import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { 
  faCrown, 
  faGift, 
  faMobile, 
  faUser, 
  faShield, 
  faLock, 
  faGlobe, 
  faComments, 
  faSignOutAlt
} from '@fortawesome/free-solid-svg-icons';
import { MenuItem } from '../../../types/index.ts';
import styles from './styles.module.scss';

interface MenuListProps {
  items: MenuItem[];
}

const MenuList: React.FC<MenuListProps> = ({ items }) => {
  const getActionIcon = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      marketplace: faCrown,
      loyalty: faCrown,
      promotions: faGift,
      vip: faCrown,
      app: faMobile,
      account: faUser,
      privacy: faShield,
      password: faLock,
      language: faGlobe,
      support: faComments,
      logout: faSignOutAlt
    };
    
    return iconMap[iconName] || faGift;
  };

  return (
    <div className={styles.section}>
      <ul className={styles.menuList}>
        {items.map((item, itemIndex) => (
          <li key={itemIndex} className={styles.menuItem}>
            <button className={styles.menuLink}>
              <div className={styles.menuIcon}>
                <FontAwesomeIcon icon={getActionIcon(item.icon)} size="lg" />
              </div>
              <span className={styles.menuText}>{item.label}</span>
              <FontAwesomeIcon icon={faChevronRight} className={styles.arrow} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuList;