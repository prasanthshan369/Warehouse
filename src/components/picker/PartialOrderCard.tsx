import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Order } from '@/src/api/types';
import { useDataStore } from '@/src/store/useDataStore';

interface PartialOrderCardProps {
    order: Order;
}

const PartialOrderCard: React.FC<PartialOrderCardProps> = ({ order }) => {
    const router = useRouter();
    const isAvailable = order.stockStatus === 'available';
    
    return (
        <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
            className={`p-5 rounded-2xl mb-4 border ${
                isAvailable 
                    ? 'bg-[#E8F4EC] border-[#0F7635]' 
                    : 'bg-[#FDF2E2] border-[#C5974E]'
            }`}
            style={{ borderWidth: 1.5 }}
        >
            {/* Header */}
            <View className="mb-0.5">
                <Text className="text-[#1A1A1A] font-inter-bold text-[20px]">
                    Order #{order.id}
                </Text>
            </View>
            
            <Text className="text-[#222222] text-[13px] mb-4 font-inter-medium">
                {order.date || 'No date'}
            </Text>

            {/* Out of stock meds */}
            <Text className="text-[#222222] text-[14px] font-inter-bold mb-2">
                Out of stock meds
            </Text>
            
            <View className="flex-row flex-wrap mb-5">
                {order.outOfStockMeds?.map((med, index) => (
                    <View 
                        key={index} 
                        className={`px-3.5 py-1.5 rounded-full mr-2 mb-2 ${
                            isAvailable ? 'bg-[#D1E5D8]' : 'bg-[#E9D6BF]'
                        }`}
                    >
                        <Text className="text-[#222222] text-[13px] font-inter-bold">
                            {med}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Footer */}
            <View className="flex-row justify-between items-center mt-auto">
                <Text className="text-[#222222] text-[13px] font-inter-medium">
                    {order.pickedCount ?? 0} of {order.totalCount ?? 0} Meds Picked
                </Text>
                
                {isAvailable ? (
                    <View className="flex-row items-center">
                        <Text className="text-[#0F7635] font-inter-bold text-[14px] mr-1">
                            Stock Available
                        </Text>
                        <View className="flex-row">
                            <Ionicons name="chevron-forward" size={14} color="#1B5E20" />
                            <Ionicons name="chevron-forward" size={14} color="#1B5E20" style={{ marginLeft: -8 }} />
                        </View>
                    </View>
                ) : (
                    <View className="flex-row items-center">
                        <Text className="text-[#1A1A1A] font-inter-bold text-[14px] mr-1.5">
                            Waiting for stock
                        </Text>
                        <Ionicons name="hourglass-outline" size={15} color="#1A1A1A" />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default React.memo(PartialOrderCard);
