import axios from 'axios';

const api = axios.create({
  baseURL: 'https://workers-phone-attention-platform.trycloudflare.com  ',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});
export default api;
