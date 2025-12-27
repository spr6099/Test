import React from "react";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import { Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/dashboard/Dashboard";
import CreateTask from "./pages/tasks/CreateTask";
import TaskList from "./pages/tasks/TaskList";
import AuthRoute from "./routes/authRoutes";

const App = () => {
  // const isAuthenticated = !!localStorage.getItem("user");
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<AuthRoute />}>
        <Route element={<Layout />}>
          <Route path="/taskList" element={<TaskList />} />
          <Route path="/createTask" element={<CreateTask />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
