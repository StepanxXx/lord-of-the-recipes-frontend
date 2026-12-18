'use client';

import ReactPaginate from 'react-paginate';
import styles from './ListPagination.module.css';

interface ListPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'recipes';
}

export default function ListPagination({
  currentPage,
  totalPages,
  onPageChange,
  variant,
}: ListPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      className={`${styles.pagination}${variant === 'recipes' ? ` ${styles.recipes}` : ''}`}
      aria-label="Pagination"
    >
      <ReactPaginate
        pageCount={totalPages}
        forcePage={currentPage - 1}
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        breakLabel="..."
        previousLabel={null}
        nextLabel={null}
        previousClassName={
          variant === 'recipes' ? styles.hiddenArrow : undefined
        }
        nextClassName={variant === 'recipes' ? styles.hiddenArrow : undefined}
        containerClassName={styles.list}
        pageClassName={styles.pageItem}
        pageLinkClassName={styles.pageLink}
        activeLinkClassName={styles.activeLink}
        breakClassName={styles.breakItem}
        breakLinkClassName={styles.breakLink}
      />
    </nav>
  );
}
