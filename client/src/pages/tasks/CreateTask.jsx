import { useState } from "react";
import { createTask } from "../../services/taskServices";

const CreateTask = ({ onTaskAdded }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const task = await createTask({ title, description });
      onTaskAdded && onTaskAdded(task);
      setTitle("");
      setDescription("");
      alert("Task added successfully");
    } catch (error) {
      alert("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md space-y-4 max-w-xl mx-auto"
    >
      <h3 className="text-xl font-semibold text-gray-800">Add Task</h3>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 max-w-full"
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 resize-none max-w-full"
        rows={3}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 disabled:opacity-50 transition"
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
};

export default CreateTask;
