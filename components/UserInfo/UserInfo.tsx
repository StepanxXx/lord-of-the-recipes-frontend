'use client';

import { useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { UserProfileData } from '@/types/user';
import styles from './UserInfo.module.css';

interface UserInfoProps {
  user: UserProfileData;
  isOwnProfile: boolean;
  isFollowing?: boolean;
  isAvatarUploading?: boolean;
  onAvatarChange: (file: File) => void;
  onLogout: () => void;
  onFollowToggle: () => void;
}

const DEFAULT_AVATAR = '/no-image.webp';

export default function UserInfo({
  user,
  isOwnProfile,
  isFollowing = false,
  isAvatarUploading = false,
  onAvatarChange,
  onLogout,
  onFollowToggle,
}: UserInfoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onAvatarChange(file);
    }
    e.target.value = '';
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.avatarBox}>
          <Image
            src={user.avatar || DEFAULT_AVATAR}
            alt={user.name || 'Avatar'}
            className={`${styles.avatar} ${user.avatar ? '' : styles.noAvatar}`}
            width={80}
            height={80}
            onError={e => {
              e.currentTarget.src = DEFAULT_AVATAR;
            }}
          />
          {isOwnProfile && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className={styles.hiddenInput}
                onChange={handleFileChange}
                disabled={isAvatarUploading}
              />
              <button
                type="button"
                className={styles.addAvatarBtn}
                aria-label="Change avatar"
                disabled={isAvatarUploading}
                onClick={() => fileInputRef.current?.click()}
              >
                <svg className={styles.plusIcon} width={16} height={16}>
                  <use href="/sprite.svg#icon-plus" />
                </svg>
              </button>
            </>
          )}
        </div>
        <h3 className={styles.name}>{user.name}</h3>
        <ul className={styles.statsList}>
          {user.email && (
            <li className={styles.statsItem}>
              <span className={styles.statsLabel}>Email:</span>
              <span className={styles.statsValue}>{user.email}</span>
            </li>
          )}
          <li className={styles.statsItem}>
            <span className={styles.statsLabel}>Added recipes:</span>
            <span className={styles.statsValue}>{user.recipesCount}</span>
          </li>
          {isOwnProfile && (
            <li className={styles.statsItem}>
              <span className={styles.statsLabel}>Favorites:</span>
              <span className={styles.statsValue}>{user.favoritesCount}</span>
            </li>
          )}
          <li className={styles.statsItem}>
            <span className={styles.statsLabel}>Followers:</span>
            <span className={styles.statsValue}>{user.followersCount}</span>
          </li>
          {isOwnProfile && (
            <li className={styles.statsItem}>
              <span className={styles.statsLabel}>Following:</span>
              <span className={styles.statsValue}>{user.followingCount}</span>
            </li>
          )}
        </ul>
      </div>
      {isOwnProfile ? (
        <button type="button" className={styles.actionBtn} onClick={onLogout}>
          Log Out
        </button>
      ) : (
        <button
          type="button"
          className={styles.actionBtn}
          onClick={onFollowToggle}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      )}
    </div>
  );
}
