import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Order, OrderItem } from '@/src/api/types';
import { dataService } from '@/src/api/dataServices';
import OrderItemCard from './OrderItemCard';
import PickingProgressFooter from './PickingProgressFooter';
import ConfirmMoveBottomSheet from './ConfirmMoveBottomSheet';
import PartialQuantityModal from './PartialQuantityModal';
import { ItemPickingSkeletonList } from './ItemPickingSkeleton';
import { useDataStore } from '@/src/store/useDataStore';

interface OrderPickingViewProps {
    orderId: string;
}

const OrderPickingView: React.FC<OrderPickingViewProps> = ({ orderId }) => {
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [pickingItems, setPickingItems] = useState<OrderItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isConfirmSheetVisible, setConfirmSheetVisible] = useState(false);
    const [isPartialModalVisible, setPartialModalVisible] = useState(false);
    const [activeItemForPartial, setActiveItemForPartial] = useState<OrderItem | null>(null);
    const { setActiveTab } = useDataStore();

    useEffect(() => {
        loadOrder();
    }, [orderId]);

    const loadOrder = async () => {
        try {
            const data = await dataService.getOrderDetails(orderId);
            if (data) {
                setOrder(data);
                setPickingItems(data.pickingItems || []);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = (id: string, newStatus: 'pending' | 'partial' | 'completed') => {
        setPickingItems(prev => prev.map(item => {
            if (item.id === id) {
                // If it was partial and being set to pending/completed, reset picked qty or set to total
                const pickedQty = newStatus === 'completed' ? item.requiredQty : 0;
                return { ...item, status: newStatus, pickedQty };
            }
            return item;
        }));
    };

    const handlePartialConfirm = (quantity: number) => {
        if (activeItemForPartial) {
            setPickingItems(prev => prev.map(item => {
                if (item.id === activeItemForPartial.id) {
                    // If entered quantity equals required, mark as completed
                    const newStatus = quantity === item.requiredQty ? 'completed' : 'partial';
                    return { ...item, status: newStatus, pickedQty: quantity };
                }
                return item;
            }));
            setPartialModalVisible(false);
            setActiveItemForPartial(null);
        }
    };

    const pickedCount = pickingItems.filter(item => item.status === 'completed').length;
    const isAnyPartial = pickingItems.some(item => item.status === 'partial');

    const insets = useSafeAreaInsets();

    return (
        <View className="flex-1 bg-white">
            {/* Custom Header */}
            <View 
                style={{ paddingTop: (insets.top || 40) + 20 }}
                className="px-5 pb-4 flex-row justify-between items-center"
            >
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="mr-5">
                        <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                    <View>
                        <Text className="text-[#222222] text-[18px] font-bold">Order #{orderId}</Text>
                        <Text className="text-[#6A6A6A] text-[12px] font-normal mt-0.5">{loading ? '...' : `${order?.totalCount} Items`}</Text>
                    </View>
                </View>
                <View className="flex-row items-center">
                    <TouchableOpacity className="mr-6">
                        <Ionicons name="information-circle-outline" size={24} color="#1A1A1A" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="print-outline" size={22} color="#1A1A1A" />
                    </TouchableOpacity>
                </View>
            </View>

            {loading ? (
                <View className="flex-1 bg-[#F9F9F9]">
                    <ItemPickingSkeletonList />
                </View>
            ) : !order ? (
                <View className="flex-1 justify-center items-center bg-white">
                    <Text>Order not found</Text>
                </View>
            ) : (
                <ScrollView 
                    className="flex-1 px-5 pt-4 bg-[#F9F9F9]"
                    showsVerticalScrollIndicator={false}
                >
                    {pickingItems.map(item => (
                        <OrderItemCard 
                            key={item.id} 
                            item={item} 
                            onToggleStatus={handleToggleStatus}
                            onPartialPress={(item) => {
                                setActiveItemForPartial(item);
                                setPartialModalVisible(true);
                            }}
                        />
                    ))}
                </ScrollView>
            )}

            {/* Progress Footer */}
            {!loading && order && (
                <PickingProgressFooter 
                    totalItems={pickingItems.length}
                    pickedItems={pickedCount}
                    isAnyPartial={isAnyPartial}
                    onMainPress={() => setConfirmSheetVisible(true)}
                />
            )}

            {/* Finalize Confirmation Sheet */}
            <ConfirmMoveBottomSheet 
                isVisible={isConfirmSheetVisible}
                onClose={() => setConfirmSheetVisible(false)}
                onConfirm={() => {
                    setConfirmSheetVisible(false);
                    setActiveTab('new');
                    router.push('/picker');
                }}
                message={isAnyPartial 
                    ? "Are you sure you want to move this order to partial?" 
                    : "Are you sure you want to move this order to packer?"
                }
            />

            {/* Partial Quantity Modal */}
            <PartialQuantityModal 
                isVisible={isPartialModalVisible}
                item={activeItemForPartial}
                onClose={() => {
                    setPartialModalVisible(false);
                    setActiveItemForPartial(null);
                }}
                onConfirm={handlePartialConfirm}
            />
        </View>
    );
};

export default OrderPickingView;
