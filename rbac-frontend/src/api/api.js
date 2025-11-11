import axios from "axios";

const API_URL = "http://localhost:7002/api";

const API = axios.create({
  baseURL: API_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (data) => API.post(`/auth/login`, data);
export const registerUser = (data) => API.post(`/auth/register`, data);
export const getPosts = () => API.get(`/posts`);
export const createPost = (data) => API.post(`/posts`, data);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const updatePost = (id, data) => API.put(`/posts/${id}`, data);