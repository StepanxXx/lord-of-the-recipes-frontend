'use client';

import { useSyncExternalStore } from 'react';
import css from './Copyright.module.css';

const subscribe = () => () => {};
const getCurrentYear = () => new Date().getFullYear();

interface CopyrightProps {
  initialYear: number;
}

export default function Copyright({ initialYear }: CopyrightProps) {
  const year = useSyncExternalStore(
    subscribe,
    getCurrentYear,
    () => initialYear
  );

  return <p className={css.copyright}>@{year}, Foodies. All rights reserved</p>;
}
