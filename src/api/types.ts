export type OrderStatus = 'new' | 'partial' | 'completed';

export interface WarehouseStat {
    id: string;
    title: string;
    badge: string | null;
    value: number;
    label: string;
    itemsPerHr: number;
    activeHours: number;
    medsDelta: number;
    gradient: [string, string];
    illustration: 'picks' | 'packs';
}

export interface OrderItem {
    id: string;
    name: string;
    manufacturer: string;
    batchNo: string;
    expiryDate: string;
    requiredQty: number;
    pickedQty: number;
    description: string;
    status: 'pending' | 'partial' | 'completed';
}

export interface Order {
    id: string;
    items?: string[];
    extraItems?: number;
    timeAgo?: string;
    status: OrderStatus;
    // Fields for partial orders
    date?: string;
    outOfStockMeds?: string[];
    pickedCount?: number;
    totalCount?: number;
    stockStatus?: 'available' | 'waiting';
    // Fields for completed orders
    customerName?: string;
    completionDate?: string;
    totalItems?: number;
    // Field for full picking list
    pickingItems?: OrderItem[];
}
