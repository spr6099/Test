
import { useEffect, useState } from "react";
import { fetchTasks, deleteTask, updateTask } from "../../services/taskServices";
import CreateTask from "./CreateTask";
import TaskFilters from "./TaskFilters";
import TaskItem from "./TaskItem";
import Pagination from "./Pagination";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const limit = 5;

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await fetchTasks({ search, status, page, limit });
      setTasks(data.tasks);
      setTotalPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [search, status, page]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Task Manager</h2>

        <CreateTask onTaskAdded={loadTasks} />

        <TaskFilters
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          resetPage={() => setPage(1)}
        />

        {loading ? (
          <p className="text-center text-gray-500 mt-6">Loading...</p>
        ) : tasks.length === 0 ? (
          <p className="text-center text-gray-500 mt-6">No tasks found</p>
        ) : (
          <div className="mt-6 space-y-3">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onDelete={async () => {
                  await deleteTask(task._id);
                  loadTasks();
                }}
                onUpdate={async (id, data) => {
                  await updateTask(id, data);
                  loadTasks();
                }}
              />
            ))}
          </div>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage(page - 1)}
          onNext={() => setPage(page + 1)}
        />
      </div>
    </div>
  );
};

export default TaskList;



// import { useEffect, useState } from "react";
// import {
//   deleteTask,
//   fetchTasks,
//   updateTask,
//   updateTaskStatus,
// } from "../../services/taskServices";
// import CreateTask from "./CreateTask";

// const TaskList = () => {
//   const [tasks, setTasks] = useState([]);
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("");
//   const [page, setPage] = useState(1);

//   const limit = 5;
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const [editingTaskId, setEditingTaskId] = useState(null);
//   const [editData, setEditData] = useState({
//     title: "",
//     description: "",
//     status: "",
//   });

//   useEffect(() => {
//     loadTasks();
//   }, [search, status, page]);

//   const loadTasks = async () => {
//     setLoading(true);
//     try {
//       const data = await fetchTasks({ search, status, page, limit });
//       setTasks(data.tasks);
//       setTotalPages(data.pages);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
//       <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-4 sm:p-6">
//         <h2 className="text-2xl font-semibold mb-4 text-gray-800">
//           Task Manager
//         </h2>

//         {/* Create Task */}
//         <CreateTask onTaskAdded={loadTasks} />

//         {/* Search & Filter */}
//         <div className="flex flex-col sm:flex-row gap-3 mt-4">
//           <input
//             type="text"
//             placeholder="Search task..."
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(1);
//             }}
//             className="w-full sm:w-2/3 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
//           />

//           <select
//             value={status}
//             onChange={(e) => {
//               setStatus(e.target.value);
//               setPage(1);
//             }}
//             className="w-full sm:w-1/3 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
//           >
//             <option value="">All Status</option>
//             <option value="pending">Pending</option>
//             <option value="completed">Completed</option>
//           </select>
//         </div>

//         {/* Task List */}
//         <div className="mt-6 space-y-3">
//           {loading ? (
//             <p className="text-center text-gray-500">Loading tasks...</p>
//           ) : tasks.length === 0 ? (
//             <p className="text-center text-gray-500">No tasks found</p>
//           ) : (
//             tasks.map((task) => (
//               <div
//                 key={task._id}
//                 className="border rounded-lg p-4 flex flex-col gap-2"
//               >
//                 {editingTaskId === task._id ? (
//                   <>
//                     <input
//                       value={editData.title}
//                       onChange={(e) =>
//                         setEditData({ ...editData, title: e.target.value })
//                       }
//                       className="border px-2 py-1 rounded"
//                     />
//                     <textarea
//                       value={editData.description}
//                       onChange={(e) =>
//                         setEditData({
//                           ...editData,
//                           description: e.target.value,
//                         })
//                       }
//                       className="border px-2 py-1 rounded resize-none"
//                       rows={3}
//                       placeholder="Task description"
//                     />
//                     <select
//                       value={editData.status}
//                       onChange={(e) =>
//                         setEditData({ ...editData, status: e.target.value })
//                       }
//                       className="border px-2 py-1 rounded"
//                     >
//                       <option value="pending">Pending</option>
//                       <option value="completed">Completed</option>
//                     </select>

//                     <div className="flex gap-2">
//                       <button
//                         onClick={async () => {
//                           await updateTask(task._id, editData);
//                           setEditingTaskId(null);
//                           loadTasks();
//                         }}
//                         className="px-3 py-1 bg-green-600 text-white rounded"
//                       >
//                         Save
//                       </button>

//                       <button
//                         onClick={() => setEditingTaskId(null)}
//                         className="px-3 py-1 bg-gray-400 text-white rounded"
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <h4 className="text-lg font-medium">{task.title}</h4>
//                     <p className="text-sm text-gray-600">{task.description}</p>
//                     <p>Status: {task.status}</p>

//                     <button
//                       onClick={() => {
//                         setEditingTaskId(task._id);
//                         setEditData({
//                           title: task.title,
//                           status: task.status,
//                           description: task.description,
//                         });
//                       }}
//                       className="px-3 py-1 bg-blue-600 text-white rounded w-fit"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={async () => {
//                         if (
//                           !window.confirm(
//                             "Are you sure you want to delete this task?"
//                           )
//                         )
//                           return;
//                         await deleteTask(task._id);
//                         loadTasks();
//                       }}
//                       className="px-3 py-1 bg-red-600 text-white rounded w-fit"
//                     >
//                       Delete
//                     </button>
//                   </>
//                 )}
//               </div>
//             ))
//           )}
//         </div>

//         {/* Pagination */}
//         <div className="flex items-center justify-between mt-6">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage(page - 1)}
//             className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
//           >
//             Prev
//           </button>

//           <span className="text-gray-600">
//             Page {page} of {totalPages}
//           </span>

//           <button
//             disabled={page === totalPages}
//             onClick={() => setPage(page + 1)}
//             className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TaskList;
