import { create } from 'zustand';
import { dataService } from '../api/dataServices';
import { WarehouseStat, Order, OrderStatus } from '../api/types';
import { WAREHOUSE_STATS as STATIC_STATS, ORDERS as STATIC_ORDERS } from '../constants/data';

interface DataState {
    // Warehouse Stats State
    warehouseStats: WarehouseStat[];
    statsLoading: boolean;
    statsError: string | null;

    // Orders State
    orders: Order[];
    ordersLoading: boolean;
    ordersError: string | null;
    activeTab: OrderStatus;
    
    // Actions
    fetchWarehouseStats: () => Promise<void>;
    fetchOrders: () => Promise<void>;
    setActiveTab: (tab: OrderStatus) => void;
    clearData: () => void;
}

export const useDataStore = create<DataState>((set) => ({
    // Initial Warehouse State
    warehouseStats: STATIC_STATS as WarehouseStat[],
    statsLoading: false,
    statsError: null,

    // Initial Orders State
    orders: STATIC_ORDERS as Order[],
    ordersLoading: false,
    ordersError: null,
    activeTab: 'new',

    fetchWarehouseStats: async () => {
        set({ statsLoading: true, statsError: null });
        try {
            const data = await dataService.getWarehouseStats();
            set({ warehouseStats: data, statsLoading: false });
        } catch (error: any) {
            set({ 
                statsError: error.message || 'Failed to fetch warehouse stats', 
                statsLoading: false,
            });
        }
    },

    fetchOrders: async () => {
        set({ ordersLoading: true, ordersError: null });
        try {
            const data = await dataService.getOrders();
            set({ orders: data, ordersLoading: false });
        } catch (error: any) {
            set({ 
                ordersError: error.message || 'Failed to fetch orders', 
                ordersLoading: false 
            });
        }
    },

    setActiveTab: (tab) => set({ activeTab: tab }),

    clearData: () => set({ 
        warehouseStats: STATIC_STATS as WarehouseStat[], 
        orders: STATIC_ORDERS as Order[],
        statsError: null, 
        ordersError: null,
        activeTab: 'new'
    })
}));
