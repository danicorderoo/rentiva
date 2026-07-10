export interface AtPaginationProps {
  /**
   * Current page number (1-based indexing)
   * @default 1
   */
  currentPage?: number;
  /**
   * Number of items to display per page
   */
  pageSize?: number;
  totalPages?: number;
  /**
   * Total number of items across all pages
   */
  totalItems?: number;
  /**
   * Callback triggered when page changes
   * @param page - The new page number (1-based indexing)
   */
  onPageChange?: (page: number) => void;
}
