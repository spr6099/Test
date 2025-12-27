const Pagination = ({ page, totalPages, onPrev, onNext }) => {
  return (
    <div className="flex justify-between items-center mt-6">
      <button
        disabled={page === 1}
        onClick={onPrev}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Prev
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={onNext}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
