'use client';

import ReactPaginate from 'react-paginate';
import styles from './ListPagination.module.css';

interface ListPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ListPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ListPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <ReactPaginate
        pageCount={totalPages}
        forcePage={currentPage - 1}
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        breakLabel="..."
        previousLabel={null}
        nextLabel={null}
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
