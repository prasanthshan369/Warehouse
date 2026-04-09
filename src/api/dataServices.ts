import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../utils/urls';
import { WAREHOUSE_STATS, ORDERS } from '../constants/data';
import { WarehouseStat, Order } from './types';

const MOCK_DELAY = 800;

export const dataService = {
    /**
     * MOCK API: Fetch warehouse statistics
     */
    getWarehouseStats: async (): Promise<WarehouseStat[]> => {
        try {
            await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
            return WAREHOUSE_STATS as WarehouseStat[];
        } catch (error) {
            console.error('Error fetching warehouse stats:', error);
            throw new Error('Could not load statistics');
        }
    },

    /**
     * MOCK API: Fetch orders for the Picker tab
     */
    getOrders: async (): Promise<Order[]> => {
        try {
            await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
            return ORDERS as Order[];
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw new Error('Could not load orders');
        }
    },

    /**
     * MOCK API: Fetch detailed order information for picking
     */
    getOrderDetails: async (id: string): Promise<Order | null> => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            const order = ORDERS.find(o => o.id === id);
            return order || null;
        } catch (error) {
            console.error('Error fetching order details:', error);
            throw new Error('Could not load order details');
        }
    }
};
