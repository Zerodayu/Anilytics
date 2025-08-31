import axios from "axios";

const api = axios.create({
  baseURL: "https://analytics-vhqh.onrender.com/api",
});

export default api;