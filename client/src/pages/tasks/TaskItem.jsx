import { useState } from "react";
import TaskEditForm from "./TaskEditForm";

const TaskItem = ({ task, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 
                    hover:shadow-md transition-all duration-200">
      {isEditing ? (
        <TaskEditForm
          task={task}
          onCancel={() => setIsEditing(false)}
          onSave={async (data) => {
            await onUpdate(task._id, data);
            setIsEditing(false);
          }}
        />
      ) : (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          {/* Left Content */}
          <div className="space-y-2">
            <h4 className="text-lg font-semibold text-gray-900">
              {task.title}
            </h4>

            {task.description && (
              <p className="text-sm text-gray-600 max-w-lg">
                {task.description}
              </p>
            )}

            {/* Status */}
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  task.status === "completed"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              />
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  task.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {task.status}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 self-end sm:self-start">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-1.5 text-sm font-medium
                         text-blue-600 border border-blue-200
                         rounded-md hover:bg-blue-50 transition"
            >
              Edit
            </button>

            <button
              onClick={() => {
                if (window.confirm("Delete this task?")) onDelete();
              }}
              className="px-4 py-1.5 text-sm font-medium
                         text-red-600 border border-red-200
                         rounded-md hover:bg-red-50 transition"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
