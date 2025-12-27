import axios from "axios";
import axiosInstance from "../api/axiosInstance";

export const RegisterUser = async (userData) => {
  try {
    const response = await axiosInstance.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error.response ? error.response.data : new Error("Server Error");
  }
};

export const loginUser = async (userData) => {
  try {
    const response = await axiosInstance.post("/auth/login", userData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error.response ? error.response.data : new Error("Server Error");
  }
};

