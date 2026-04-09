import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { OrderItem } from '@/src/api/types';

interface OrderItemCardProps {
    item: OrderItem;
    onToggleStatus: (id: string, status: 'pending' | 'partial' | 'completed') => void;
    onPartialPress?: (item: OrderItem) => void;
}

const OrderItemCard: React.FC<OrderItemCardProps> = ({ item, onToggleStatus, onPartialPress }) => {
    const isCompleted = item.status === 'completed';
    const isPartial = item.status === 'partial';

    const getBgColor = () => {
        if (isCompleted) return 'bg-[#E8F4EC] border-[#A0C9AF]';
        if (isPartial) return 'bg-[#FDF2E2] border-[#EAD2AF]';
        return 'bg-white border-[#EEEEEE]';
    };

    return (
        <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => onToggleStatus(item.id, isCompleted ? 'pending' : 'completed')}
            className={`p-5 rounded-2xl mb-4 border boder-[#E6E6E6] ${getBgColor()}`}
            style={{ borderWidth: 1.5 }}
        >
            <View className="flex-row justify-between">
                <View className="flex-1">
                    <Text className="text-[#222222] font-bold text-[18px] mb-1">{item.name}</Text>
                    <Text className="text-[#6A6A6A] text-[12px] mb-3">{item.manufacturer}</Text>
                    
                    <View className="flex-row items-center mb-6">
                        <View 
                            style={{ backgroundColor: isCompleted ? '#B3DBC2' : isPartial ? '#E9D6BF' : '#F0F0F0' }}
                            className="px-3 py-1.5 rounded-lg mr-2"
                        >
                            <Text className="text-[#1A1A1A] text-[10px] font-bold">Batch No: {item.batchNo}</Text>
                        </View>
                        <View 
                            style={{ backgroundColor: isCompleted ? '#B3DBC2' : isPartial ? '#E9D6BF' : '#F0F0F0' }}
                            className="px-3 py-1.5 rounded-lg"
                        >
                            <Text className="text-[#1A1A1A] text-[10px] font-bold">EXP {item.expiryDate}</Text>
                        </View>
                    </View>

                    <View className="flex-row items-baseline">
                        <Text className="text-[#0F7635] text-4xl font-extrabold">
                            {isPartial ? item.pickedQty : item.requiredQty}
                        </Text>
                        <Text className="text-[#1A1A1A] text-sm font-bold ml-2">
                            {isPartial ? `of ${item.requiredQty} Units Picked` : `Unit${item.requiredQty > 1 ? 's' : ''} Required`}
                        </Text>
                    </View>
                    
                    {item.description && (
                        <Text className="text-[#6A6A6A] text-[10px] font-medium mt-1">
                            {item.description}
                        </Text>
                    )}
                </View>

                <View className="items-end justify-between">
                    <TouchableOpacity 
                        onPress={() => {
                            if (isPartial && onPartialPress) {
                                onPartialPress(item);
                            } else {
                                onToggleStatus(item.id, isCompleted ? 'pending' : 'completed');
                            }
                        }}
                    >
                        {isCompleted ? (
                            <View className="bg-[#0F7635] rounded-md p-0.5">
                                <Ionicons name="checkmark" size={20} color="white" />
                            </View>
                        ) : isPartial ? (
                            <Feather name="edit-3" size={22} color="#1A1A1A" />
                        ) : (
                            <View className="w-6 h-6 border-2 border-[#0F7635] rounded-md" />
                        )}
                    </TouchableOpacity>

                    {!isCompleted && (
                        <TouchableOpacity 
                            onPress={() => {
                                if (onPartialPress) {
                                    onPartialPress(item);
                                } else {
                                    onToggleStatus(item.id, isPartial ? 'pending' : 'partial');
                                }
                            }}
                            className={`px-6 py-2 rounded-xl ${isPartial ? 'bg-black/5' : 'bg-[#F2F2F2]'}`}
                        >
                            <Text className={`text-[12px] font-bold ${isPartial ? 'text-black/30' : 'text-[#1A1A1A]'}`}>
                                Partial
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default React.memo(OrderItemCard);
