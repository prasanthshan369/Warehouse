import { icons } from "./icons";
import { Order, WarehouseStat, OrderItem } from "../api/types";

export const APP_TITLE = {
    name: "CareSure",
}

export const USER_DATA = {
    name: "Alex Nil",
    shift: "08:00-16:00",
    avatar: "https://avatar.iran.liara.run/public/33",
};

export const tabs = [
    {
        name: "index",
        title: "Home",
        icon: icons.home,
    },
    {
        name: "picker",
        title: "Picker",
        icon: icons.picker,
    },
    {
        name: "packer",
        title: "Packer",
        icon: icons.packer,
    },
    {
        name: "profile",
        title: "Profile",
        icon: icons.profile,
    },
];

export const WAREHOUSE_STATS = [
    {
        id: "picks",
        title: "Today's Picks",
        badge: "Almost there! 1500 to go",
        value: 140,
        label: "Orders",
        itemsPerHr: 245,
        activeHours: 6,
        medsDelta: 1470,
        gradient: ["#8A84FF", "#7D79DC"] as [string, string],
        illustration: "picks" as const,
    },
    {
        id: "packs",
        title: "Today's Packs",
        badge: null,
        value: 136,
        label: "Orders",
        itemsPerHr: 193,
        activeHours: 7,
        medsDelta: 1210,
        gradient: ["#F0948A", "#E36C61"] as [string, string],
        illustration: "packs" as const,
    },
];

export const MOCK_PICKING_ITEMS: OrderItem[] = [
    {
        id: "item1",
        name: "Amoxicillin",
        manufacturer: "Pfizer Inc.",
        batchNo: "B12345",
        expiryDate: "05/2026",
        requiredQty: 2,
        pickedQty: 0,
        description: "10 tablets per strip",
        status: "pending"
    },
    {
        id: "item2",
        name: "Insulin Glargine",
        manufacturer: "Sanofi",
        batchNo: "B12345",
        expiryDate: "05/2026",
        requiredQty: 6,
        pickedQty: 0,
        description: "",
        status: "pending"
    },
    {
        id: "item3",
        name: "Cetirizine",
        manufacturer: "GlaxoSmithKline",
        batchNo: "B12345",
        expiryDate: "05/2026",
        requiredQty: 1,
        pickedQty: 0,
        description: "",
        status: "pending"
    }
];

export const ORDERS: Order[] = [
    // NEW ORDERS
    {
        id: "RX-7721",
        items: ["Paracetamol", "Amoxicillin"],
        extraItems: 3,
        timeAgo: "22m ago",
        status: "new",
        totalCount: 10,
        pickingItems: MOCK_PICKING_ITEMS
    },
    {
        id: "RX-5846",
        items: ["Paracetamol", "Amoxicillin"],
        extraItems: 3,
        timeAgo: "17m ago",
        status: "new",
        totalCount: 10,
        pickingItems: MOCK_PICKING_ITEMS
    },
    {
        id: "RX-6817",
        items: ["Paracetamol", "Amoxicillin"],
        extraItems: 3,
        timeAgo: "15m ago",
        status: "new"
    },
    {
        id: "RX-8546",
        items: ["Paracetamol", "Amoxicillin"],
        extraItems: 3,
        timeAgo: "9m ago",
        status: "new"
    },

    // PARTIAL ORDERS
    {
        id: "RX-7721-P",
        date: "04 Apr, 10:30 AM",
        outOfStockMeds: ["Amoxicillin", "Cetirizine"],
        pickedCount: 8,
        totalCount: 10,
        stockStatus: "available",
        status: "partial"
    },
    {
        id: "RX-5846-P",
        date: "04 Apr, 11:42 AM",
        outOfStockMeds: ["Insulin Glargine", "Cetirizine"],
        pickedCount: 8,
        totalCount: 10,
        stockStatus: "waiting",
        status: "partial"
    },

    // COMPLETED ORDERS
    {
        id: "RX-9824",
        customerName: "Eleanor Fitzpatrick",
        date: "Apr 12, 2026 • 10:30 AM",
        completionDate: "Apr 12, 2026 • 11:15 AM",
        totalItems: 10,
        status: "completed"
    },
    {
        id: "RX-5698",
        customerName: "Marcus Johnson",
        date: "Apr 12, 2026 • 10:30 AM",
        completionDate: "Apr 12, 2026 • 11:45 AM",
        totalItems: 20,
        status: "completed"
    }
];