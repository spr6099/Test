import axiosInstance from "../api/axiosInstance";

export const fetchTasks = async ({ search, status, page, limit }) => {
  const res = await axiosInstance.get("/tasks", {
    params: { search, status, page, limit },
  });
  return res.data;
};



export const createTask = async (taskData) => {
  const res = await axiosInstance.post("/tasks", taskData);
  return res.data;
};


export const updateTaskStatus = async (id, status) => {
  const response = await axiosInstance.patch(`/tasks/${id}/status`, { status });
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const res = await axiosInstance.put(`/tasks/${id}`, taskData);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await axiosInstance.delete(`/tasks/${id}`);
  return res.data;
};
