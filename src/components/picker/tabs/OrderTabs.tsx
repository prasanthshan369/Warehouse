import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import OrderCard from '../OrderCard';
import PartialOrderCard from '../PartialOrderCard';
import CompletedOrderCard from '../CompletedOrderCard';
import { Order } from '@/src/api/types';

interface TabProps {
    orders: Order[];
}

export const NewOrdersTab: React.FC<TabProps> = ({ orders }) => {
    if (orders?.length === 0) return (
        <View className="py-20 items-center">
            <Text className="text-black/30 font-inter-medium">No new orders</Text>
        </View>
    );

    return (
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
            {orders?.map(order => <OrderCard key={order.id} order={order} />)}
        </ScrollView>
    );
};

export const PartialOrdersTab: React.FC<TabProps> = ({ orders }) => {
    if (orders?.length === 0) return (
        <View className="py-20 items-center">
            <Text className="text-black/30 font-inter-medium">No partial orders</Text>
        </View>
    );

    return (
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
            {orders?.map(order => <PartialOrderCard key={order.id} order={order} />)}
        </ScrollView>
    );
};

export const CompletedOrdersTab: React.FC<TabProps> = ({ orders }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredOrders = orders?.filter(order => 
        order.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName?.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    return (
        <View className="flex-1">
            {/* Search and Sort Bar */}
            <View className="px-5 mb-6 flex-row items-center">
                <View className="flex-1 flex-row items-center bg-[#F2F2F2] rounded-xl px-4 py-3">
                    <Ionicons name="search" size={18} color="#6A6A6A" />
                    <TextInput 
                        placeholder="Search order ID"
                        placeholderTextColor="#6A6A6A"
                        className="flex-1 ml-3 text-[#1A1A1A] font-medium"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity className="ml-4 p-2">
                    <MaterialCommunityIcons name="swap-vertical" size={24} color="#6A6A6A" />
                </TouchableOpacity>
            </View>

            {/* List */}
            <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
                {filteredOrders.length === 0 ? (
                    <View className="py-20 items-center">
                        <Text className="text-black/30 font-inter-medium">No completed orders found</Text>
                    </View>
                ) : (
                    filteredOrders.map(order => <CompletedOrderCard key={order.id} order={order} />)
                )}
            </ScrollView>
        </View>
    );
};

import { TouchableOpacity } from 'react-native';
