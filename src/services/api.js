import axios from "axios";

const API = axios.create({
  baseURL: "https://poornimar.pythonanywhere.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;