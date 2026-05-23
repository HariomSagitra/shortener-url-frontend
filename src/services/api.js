import axios from "axios";

const API = axios.create({
  baseURL: "https://url-shortener-backend-zzhn.onrender.com"
});

export default API;