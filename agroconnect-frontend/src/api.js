// src/api/api.js
import axios from "axios";

// 🌐 Base URL for your backend API
const API_BASE_URL = "http://localhost:5000/api"; // change to your server URL

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔹 Add auth token automatically (if saved in localStorage)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// -------------------- AUTH -------------------- //
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};

// -------------------- FARMER DASHBOARD -------------------- //
export const getFarmerProfile = async () => {
  const response = await api.get("/farmer/profile");
  return response.data;
};

export const updateFarmerProfile = async (data) => {
  const response = await api.put("/farmer/profile", data);
  return response.data;
};

// -------------------- MARKETPLACE -------------------- //
export const getAllCrops = async () => {
  const response = await api.get("/marketplace/crops");
  return response.data;
};

export const addCrop = async (cropData) => {
  const response = await api.post("/marketplace/crops", cropData);
  return response.data;
};

export const buyCrop = async (cropId) => {
  const response = await api.post(`/marketplace/crops/${cropId}/buy`);
  return response.data;
};

// -------------------- KNOWLEDGE HUB -------------------- //
export const getArticles = async () => {
  const response = await api.get("/knowledge/articles");
  return response.data;
};

export const getArticleById = async (id) => {
  const response = await api.get(`/knowledge/articles/${id}`);
  return response.data;
};

export const addArticle = async (articleData) => {
  const response = await api.post("/knowledge/articles", articleData);
  return response.data;
};


