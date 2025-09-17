import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCreditCard, 
  faMoneyBillWave, 
  faBitcoinSign, 
  faTimes, 
  faBullseye, 
  faHistory, 
  faWallet, 
  faGift 
} from '@fortawesome/free-solid-svg-icons';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const QuickActions: React.FC = () => {
  const getActionIcon = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      deposit: faCreditCard,
      withdraw: faMoneyBillWave,
      crypto: faBitcoinSign,
      cancel: faTimes,
      bets: faBullseye,
      history: faHistory,
      transactions: faWallet,
      missions: faBullseye,
      bonuses: faGift
    };
    
    return iconMap[iconName] || faGift;
  };

  return (
    <div className={styles.section}>
      <div className={styles.actionGrid}>
        {mockData.quickActions.map((action, index) => (
          <button key={index} className={styles.actionItem}>
            <div className={styles.actionIcon}>
              <FontAwesomeIcon icon={getActionIcon(action.icon)} size="lg" />
            </div>
            <span className={styles.actionText}>{action.label}</span>
            {action.badge && (
              <div className={styles.actionBadge}>
                {action.badge}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;