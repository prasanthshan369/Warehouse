import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { 
    useAnimatedStyle, 
    SharedValue,
    interpolate
} from 'react-native-reanimated';
import { useDataStore } from '@/src/store/useDataStore';
import { OrderStatus } from '@/src/api/types';

interface PickerTabsProps {
    scrollX: SharedValue<number>;
    viewportWidth: number;
}

const PickerTabs: React.FC<PickerTabsProps> = ({ scrollX, viewportWidth }) => {
    const { activeTab, setActiveTab, orders } = useDataStore();

    const tabs: { key: OrderStatus, label: string }[] = useMemo(() => [
        { key: 'new', label: 'New Orders' },
        { key: 'partial', label: 'Partial' },
        { key: 'completed', label: 'Completed' },
    ], []);

    const tabWidth = viewportWidth / tabs.length;

    const animatedIndicatorStyle = useAnimatedStyle(() => {
        // Linearly interpolate the scroll position to the tab indicator position
        // When scrollX is 0, translateX is 0. 
        // When scrollX is viewportWidth, translateX is tabWidth.
        const translateX = interpolate(
            scrollX.value,
            [0, viewportWidth, viewportWidth * 2],
            [0, tabWidth, tabWidth * 2]
        );

        return {
            transform: [{ translateX }],
            width: tabWidth,
        };
    });

    const getPartialCount = () => {
        return orders?.filter(o => o.status === 'partial').length || 0;
    };

    return (
        <View className="flex-row border-b border-black/5 mb-6 relative">
            {/* Animated Indicator - Smoothly moves with scrollX */}
            <Animated.View 
                style={[
                    animatedIndicatorStyle,
                    {
                        position: 'absolute',
                        bottom: 0,
                        height: 2,
                        backgroundColor: '#000000',
                        zIndex: 10,
                    }
                ]}
            />

            {tabs.map((tab) => {
                const isActive = activeTab === tab.key;
                const showBadge = tab.key === 'partial' && getPartialCount() > 0;

                return (
                    <TouchableOpacity
                        key={tab.key}
                        activeOpacity={0.7}
                        onPress={() => setActiveTab(tab.key)}
                        className={`flex-1 py-4 items-center`}
                    >
                        <View className="flex-row items-center">
                            <Text className={`text-[14px] ${isActive ? 'text-[#222222] font-semibold' : 'text-[#6A6A6A] font-medium'}`}>
                                {tab.label}
                            </Text>
                            {showBadge && (
                                <View className="ml-2 bg-[#0F7635] rounded-full px-2 py-0.5">
                                    <Text className="text-white text-[10px] font-bold">
                                        {getPartialCount()}
                                    </Text>
                                </View>
                            )}
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default React.memo(PickerTabs);
