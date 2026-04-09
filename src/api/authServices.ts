import axiosInstance from './axiosInstance';

export const authService = {
    login: async (data: any) => {
        const response = await axiosInstance.post('/site/auth/login', data);
        return response.data;
    }

}