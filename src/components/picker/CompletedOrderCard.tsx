import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Order } from '@/src/api/types';

interface CompletedOrderCardProps {
    order: Order;
}

const CompletedOrderCard: React.FC<CompletedOrderCardProps> = ({ order }) => {
    const router = useRouter();

    return (
        <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
            className="bg-white p-5 rounded-2xl mb-4 border border-[#EEEEEE] shadow-sm shadow-black/5"
        >
            {/* Header */}
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-[#222222] font-inter-bold text-lg">
                    #{order.id}
                </Text>
                <Text className="text-[#6A6A6A] text-[14px] font-inter-medium">
                    {order.totalItems ?? 0} Items picked
                </Text>
            </View>

            {/* Divider */}
            <View className="h-[1px] bg-[#EEEEEE] mb-5" />

            {/* Detail Rows */}
            <View className="flex-row items-center justify-between">
                <View className="flex-1 space-y-4">
                    {/* Name */}
                    <View className="flex-row items-start">
                        <View className="mt-0.5 mr-3">
                            <Feather name="user" size={16} color="#6A6A6A" />
                        </View>
                        <View>
                            <Text className="text-[#6A6A6A] text-[12px] font-inter-medium mb-0.5">Name</Text>
                            <Text className="text-[#222222] text-[14px] font-inter-bold">{order.customerName || 'N/A'}</Text>
                        </View>
                    </View>

                    {/* Order Date & Time */}
                    <View className="flex-row items-start">
                        <View className="mt-0.5 mr-3">
                            <MaterialCommunityIcons name="calendar-clock-outline" size={16} color="#6A6A6A" />
                        </View>
                        <View>
                            <Text className="text-[#6A6A6A] text-[12px] font-inter-medium mb-0.5">Order Date & Time</Text>
                            <Text className="text-[#222222] text-[14px] font-inter-bold">{order.date || 'N/A'}</Text>
                        </View>
                    </View>

                    {/* Completion Date */}
                    <View className="flex-row items-start">
                        <View className="mt-0.5 mr-3">
                            <Ionicons name="checkmark-circle" size={16} color="#6A6A6A" />
                        </View>
                            <Text className="text-[#6A6A6A] text-[12px] font-inter-medium mb-0.5">Completion Date</Text>
                            <Text className="text-[#222222] text-[14px] font-inter-bold">{order.completionDate || 'N/A'}</Text>
                    </View>
                </View>

                {/* Arrow */}
                <Ionicons name="chevron-forward" size={20} color="#6A6A6A" />
            </View>
        </TouchableOpacity>
    );
};

export default React.memo(CompletedOrderCard);
