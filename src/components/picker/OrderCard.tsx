import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Order } from '@/src/api/types';

interface OrderCardProps {
    order: Order;
}

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
    const router = useRouter();

    return (
        <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
            className="flex-row items-center justify-between bg-white p-5 rounded-2xl mb-4 shadow-sm shadow-black/5 border border-black/5"
            style={{ 
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 15,
                elevation: 2
            }}
        >
            <View className="flex-1">
                <Text className="text-[#222222] font-inter-bold text-[18px] mb-1">
                    Order #{order.id}
                </Text>
                <Text className="text-[#6A6A6A] font-inter-medium text-[14px] mb-4" numberOfLines={1}>
                    {order.items?.join(', ') || ''}...+{order.extraItems ?? 0} items
                </Text>
                <Text className="text-[#6A6A6A] font-inter text-[12px]">
                    {order.timeAgo}
                </Text>
            </View>
            
            <Ionicons name="chevron-forward" size={20} color="#4c4c4dff" />
        </TouchableOpacity>
    );
};

export default React.memo(OrderCard);
