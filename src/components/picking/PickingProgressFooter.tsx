import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { 
    useAnimatedStyle, 
    useSharedValue, 
    withTiming,
    Easing 
} from 'react-native-reanimated';

interface PickingProgressFooterProps {
    totalItems: number;
    pickedItems: number;
    isAnyPartial: boolean;
    onMainPress: () => void;
}

const PickingProgressFooter: React.FC<PickingProgressFooterProps> = ({ 
    totalItems, 
    pickedItems, 
    isAnyPartial,
    onMainPress 
}) => {
    const progress = totalItems > 0 ? (pickedItems / totalItems) * 100 : 0;
    const isReadyForPacker = pickedItems === totalItems && !isAnyPartial;
    const isPartialAction = isAnyPartial || (pickedItems > 0 && pickedItems < totalItems);

    const animatedProgress = useSharedValue(progress);

    useEffect(() => {
        animatedProgress.value = withTiming(progress, {
            duration: 400,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
        });
    }, [progress]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: `${animatedProgress.value}%`,
        };
    });

    return (
        <View className="bg-white px-5 pt-4 pb-10 border-t border-[#EEEEEE]">
            <View className="flex-row justify-between items-center mb-3">
                <Text className="text-[#6A6A6A] text-[12px] font-medium">Picking Progress</Text>
                <Text className="text-[#1A1A1A] text-[12px] font-bold">
                    Items {pickedItems.toString().padStart(2, '0')}/{totalItems.toString().padStart(2, '0')}
                </Text>
            </View>

            {/* Progress Bar Container */}
            <View className="h-[3px] bg-[#E0E0E0] rounded-full mb-8 overflow-hidden">
                <Animated.View 
                    className="h-full bg-[#2196F3] rounded-full" 
                    style={animatedStyle} 
                />
            </View>

            <TouchableOpacity 
                activeOpacity={0.8}
                onPress={onMainPress}
                className={`w-full py-5 rounded-3xl items-center ${
                    isReadyForPacker 
                        ? 'bg-[#0F7635]' 
                        : isPartialAction 
                            ? 'bg-[#C5974E]' 
                            : 'bg-[#F2F2F2]'
                }`}
            >
                <Text className={`text-lg font-bold ${
                    isReadyForPacker || isPartialAction ? 'text-white' : 'text-black/20'
                }`}>
                    {isPartialAction ? 'Mark as Partial' : 'Move to Packer'}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default React.memo(PickingProgressFooter);
