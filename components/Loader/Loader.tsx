'use client';

import { ThreeDots } from 'react-loader-spinner';
import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.loader} role="status" aria-label="Loading">
      <ThreeDots color="#050505" width={60} height={60} />
    </div>
  );
}
