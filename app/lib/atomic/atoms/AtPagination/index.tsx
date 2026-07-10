import AtIcon from "../AtIcon";
import { AtPaginationProps } from "./types";
export * from "./types";

const DOTS = "..." as const;

function getPageItems(
  currentPage: number,
  totalPages: number,
): (number | typeof DOTS)[] {
  const items: (number | typeof DOTS)[] = [];
  const showFirst = currentPage > 2;
  const showLast = currentPage < totalPages - 1;
  const start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages, currentPage + 1);

  if (showFirst) {
    items.push(1);
    if (start > 2) items.push(start - 1 === 2 ? 2 : DOTS);
  }

  for (let i = start; i <= end; i++) items.push(i);

  if (showLast) {
    if (end < totalPages - 1) {
      items.push(end + 1 === totalPages - 1 ? totalPages - 1 : DOTS);
    }
    items.push(totalPages);
  }

  return items;
}

function AtPagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  totalPages,
}: AtPaginationProps) {
  if (!totalPages) return null;

  const handlePrevious = () => {
    if (currentPage && currentPage > 1 && onPageChange)
      onPageChange(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage && currentPage < totalPages && onPageChange)
      onPageChange(currentPage + 1);
  };

  if (totalItems === 0) {
    return null;
  }

  const items = getPageItems(currentPage ?? 1, totalPages);

  return (
    <div className="flex justify-center items-center px-4 py-3">
      {onPageChange && (
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="flex justify-center items-center bg-light-neutral9 rounded-full w-6 h-6"
          >
            <AtIcon
              name="material-symbols:arrow-forward-ios-rounded"
              size={12}
              color="neutral5"
              className="m-0 p-0 rotate-180"
            />
          </button>

          <div className="flex space-x-2 mx-6 px-2">
            {items.map((item, index) =>
              item === DOTS ? (
                <span
                  key={`dots-${index}`}
                  className="flex justify-center items-center w-8 h-8 font-semibold text-light-neutral1 text-sm select-none"
                >
                  …
                </span>
              ) : (
                <button
                  key={item}
                  onClick={() => onPageChange(item)}
                  className={`w-8 h-8 rounded-full font-semibold text-sm ${
                    currentPage === item
                      ? "bg-light-blue7 text-light-neutral2"
                      : "bg-transparent text-light-neutral1"
                  }`}
                >
                  {item}
                </button>
              ),
            )}
          </div>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="flex justify-center items-center bg-light-neutral9 rounded-full w-6 h-6"
          >
            <AtIcon
              name="material-symbols:arrow-forward-ios-rounded"
              size={12}
              color="neutral5"
            />
          </button>
        </div>
      )}
    </div>
  );
}

export default AtPagination;
