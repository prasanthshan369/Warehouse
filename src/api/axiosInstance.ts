import { API_BASE_URL } from '@/src/utils/urls';
import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosInstance;