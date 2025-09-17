import React from 'react';
import MenuList from '../MenuList/MenuList';
import LeaderboardSection from '../LeaderboardSection/LeaderboardSection';
import { mockData } from '../../../data/mock';
import styles from './MenuSections.module.scss';

const MenuSections = () => {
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