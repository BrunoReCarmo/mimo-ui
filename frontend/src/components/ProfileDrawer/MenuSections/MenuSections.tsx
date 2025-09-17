import React from 'react';
import MenuList from '../MenuList/MenuList';
import LeaderboardSection from '../LeaderboardSection/LeaderboardSection';
import { mockData } from '../../../data/mock.ts';
import styles from './styles.module.scss';

const MenuSections: React.FC = () => {
  return (
    <div className={styles.menuSections}>
      {mockData.menuSections.map((section, sectionIndex) => (
        <MenuList key={sectionIndex} items={section} />
      ))}
      <LeaderboardSection />
    </div>
  );
};

export default MenuSections;