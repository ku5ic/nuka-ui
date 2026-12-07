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

// One collator for every sort; localeCompare with no arguments uses the same
// default locale and options but resolves them on each call.
const collator = new Intl.Collator();

function compareText(a: string, b: string): number {
  return collator.compare(a, b);
}

export { getPageNumbers, compareText };
