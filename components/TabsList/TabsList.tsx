'use client';

import { TabKey } from '@/types/user';
import styles from './TabsList.module.css';

interface TabsListProps {
  isOwnProfile: boolean;
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
}

const OWN_TABS: { key: TabKey; label: string }[] = [
  { key: 'recipes', label: 'MY RECIPES' },
  { key: 'favorites', label: 'MY FAVORITES' },
  { key: 'followers', label: 'FOLLOWERS' },
  { key: 'following', label: 'FOLLOWING' },
];

const OTHER_TABS: { key: TabKey; label: string }[] = [
  { key: 'recipes', label: 'RECIPES' },
  { key: 'followers', label: 'FOLLOWERS' },
];

export default function TabsList({
  isOwnProfile,
  activeTab,
  onSelectTab,
}: TabsListProps) {
  const tabs = isOwnProfile ? OWN_TABS : OTHER_TABS;

  return (
    <div
      className={styles.tabsWrapper}
      role="tablist"
      aria-label="Profile sections"
    >
      <ul className={styles.tabsList}>
        {tabs.map(tab => {
          const isActive = activeTab === tab.key;
          return (
            <li key={tab.key} className={styles.tabItem}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tabBtn} ${isActive ? styles.active : ''}`}
                onClick={() => onSelectTab(tab.key)}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
