import axios from "axios";

const API = axios.create({
  baseURL: "https://brewbeans-k39m.vercel.app/api",
});

export default API;
