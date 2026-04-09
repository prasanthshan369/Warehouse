import React, { useEffect, useRef } from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { 
    useSharedValue, 
    useAnimatedScrollHandler, 
    runOnJS 
} from 'react-native-reanimated';
import PickerTabs from './PickerTabs';
import { NewOrdersTab, PartialOrdersTab, CompletedOrdersTab } from './tabs/OrderTabs';
import { OrderSkeletonList } from './OrderSkeleton';
import Loader from '../common/Loader';
import { useDataStore } from '@/src/store/useDataStore';
import { OrderStatus } from '@/src/api/types';

const PickerView = () => {
    const { orders, activeTab, ordersLoading, ordersError, fetchOrders, setActiveTab } = useDataStore();
    const { width } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const scrollX = useSharedValue(0);
    const scrollRef = useRef<Animated.ScrollView>(null);
    const isManualScroll = useRef(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    // Sync ScrollView position when activeTab changes (from button clicks)
    useEffect(() => {
        if (isManualScroll.current) {
            // This change came from a swipe, just clear the flag
            isManualScroll.current = false;
            return;
        }

        const index = ['new', 'partial', 'completed'].indexOf(activeTab);
        if (index !== -1) {
            scrollRef.current?.scrollTo({ x: index * width, animated: true });
        }
    }, [activeTab, width]);

    // Animated scroll handler to track scroll position in real-time
    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollX.value = event.contentOffset.x;
        },
        onMomentumEnd: (event) => {
            // Only update store at the end of a manual swipe
            const progress = event.contentOffset.x / width;
            const index = Math.round(progress);
            const statuses: OrderStatus[] = ['new', 'partial', 'completed'];
            const newStatus = statuses[index];
            
            if (newStatus && newStatus !== activeTab) {
                isManualScroll.current = true;
                runOnJS(setActiveTab)(newStatus);
            }
        }
    });

    const renderLoadingOrError = (tabWidth: number) => {
        if (ordersLoading && !orders.length) {
            return (
                <OrderSkeletonList />
            );
        }
        if (ordersError) {
            return (
                <View className="py-20 items-center" style={{ width: tabWidth }}>
                    <Text className="text-red-500">{ordersError}</Text>
                </View>
            );
        }
        return null;
    };

    const newOrders = orders.filter(o => o.status === 'new');
    const partialOrders = orders.filter(o => o.status === 'partial');
    const completedOrders = orders.filter(o => o.status === 'completed');

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <View 
                className="px-5 pb-6 pt-2 bg-white"
            >
                <Text className="text-3xl text-[#222222] font-heading tracking-tighter">
                    Picker
                </Text>
            </View>

            {/* Tab Navigation with Shared scrollX */}
            <View className="bg-white">
                <PickerTabs scrollX={scrollX} viewportWidth={width} />
            </View>

            {/* Swipeable Content */}
            <View className="flex-1 bg-[#F9F9F9]">
                <Animated.ScrollView
                    ref={scrollRef}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={scrollHandler}
                    scrollEventThrottle={16}
                    className="flex-1"
                >
                    {/* New Orders Page */}
                    <View style={{ width }}>
                        {renderLoadingOrError(width) || <NewOrdersTab orders={newOrders} />}
                    </View>

                    {/* Partial Orders Page */}
                    <View style={{ width }}>
                        {renderLoadingOrError(width) || <PartialOrdersTab orders={partialOrders} />}
                    </View>

                    {/* Completed Orders Page */}
                    <View style={{ width }}>
                        {renderLoadingOrError(width) || <CompletedOrdersTab orders={completedOrders} />}
                    </View>
                </Animated.ScrollView>
            </View>
        </View>
    );
};

export default PickerView;
