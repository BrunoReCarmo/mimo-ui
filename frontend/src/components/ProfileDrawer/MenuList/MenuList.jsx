import React from 'react';
import { ChevronRight } from 'lucide-react';
import { 
  Crown, Gift, Smartphone, User, Shield, Lock, Globe, MessageCircle, LogOut
} from 'lucide-react';
import styles from './MenuList.module.scss';

const MenuList = ({ items }) => {
  const getActionIcon = (iconName) => {
    const iconMap = {
      marketplace: <Crown size={24} />,
      loyalty: <Crown size={24} />,
      promotions: <Gift size={24} />,
      vip: <Crown size={24} />,
      app: <Smartphone size={24} />,
      account: <User size={24} />,
      privacy: <Shield size={24} />,
      password: <Lock size={24} />,
      language: <Globe size={24} />,
      support: <MessageCircle size={24} />,
      logout: <LogOut size={24} />
    };
    
    return iconMap[iconName] || <Gift size={24} />;
  };

  return (
    <div className={styles.section}>
      <ul className={styles.menuList}>
        {items.map((item, itemIndex) => (
          <li key={itemIndex} className={styles.menuItem}>
            <button className={styles.menuLink}>
              <div className={styles.menuIcon}>
                {getActionIcon(item.icon)}
              </div>
              <span className={styles.menuText}>{item.label}</span>
              <ChevronRight size={20} className={styles.arrow} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuList;