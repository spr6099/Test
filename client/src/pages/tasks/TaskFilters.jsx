const TaskFilters = ({
  search,
  status,
  onSearchChange,
  onStatusChange,
  resetPage,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mt-4">
      <input
        type="text"
        placeholder="Search task..."
        value={search}
        onChange={(e) => {
          onSearchChange(e.target.value);
          resetPage();
        }}
        className="w-full sm:w-2/3 px-3 py-2 border rounded-md"
      />

      <select
        value={status}
        onChange={(e) => {
          onStatusChange(e.target.value);
          resetPage();
        }}
        className="w-full sm:w-1/3 px-3 py-2 border rounded-md"
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
};

export default TaskFilters;
