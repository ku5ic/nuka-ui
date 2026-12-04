// Page numbers to show: first, last, and the current page with its neighbours.
function getPageNumbers(currentPage: number, totalPages: number): number[] {
  const pageSet = new Set<number>();
  pageSet.add(1);
  pageSet.add(totalPages);
  pageSet.add(currentPage);
  if (currentPage - 1 >= 1) pageSet.add(currentPage - 1);
  if (currentPage + 1 <= totalPages) pageSet.add(currentPage + 1);

  return Array.from(pageSet).sort((a, b) => a - b);
}

export { getPageNumbers };
