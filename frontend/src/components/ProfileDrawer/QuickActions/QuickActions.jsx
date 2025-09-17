import React from 'react';
import { 
  CreditCard, Banknote, Bitcoin, X, Target, History, Wallet, Gift 
} from 'lucide-react';
import { mockData } from '../../../data/mock';
import styles from './QuickActions.module.scss';

const QuickActions = () => {
  const getActionIcon = (iconName) => {
    const iconMap = {
      deposit: <CreditCard size={24} />,
      withdraw: <Banknote size={24} />,
      crypto: <Bitcoin size={24} />,
      cancel: <X size={24} />,
      bets: <Target size={24} />,
      history: <History size={24} />,
      transactions: <Wallet size={24} />,
      missions: <Target size={24} />,
      bonuses: <Gift size={24} />
    };
    
    return iconMap[iconName] || <Gift size={24} />;
  };

  return (
    <div className={styles.section}>
      <div className={styles.actionGrid}>
        {mockData.quickActions.map((action, index) => (
          <button key={index} className={styles.actionItem}>
            <div className={styles.actionIcon}>
              {getActionIcon(action.icon)}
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