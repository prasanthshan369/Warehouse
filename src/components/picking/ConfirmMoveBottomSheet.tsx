import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withTiming,
    runOnJS,
    Easing,
} from 'react-native-reanimated';
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler';

interface ConfirmMoveBottomSheetProps {
    isVisible: boolean;
    onClose: () => void;
    onConfirm: () => void;
    message: string;
}

const ConfirmMoveBottomSheet: React.FC<ConfirmMoveBottomSheetProps> = ({ 
    isVisible, 
    onClose, 
    onConfirm,
    message 
}) => {
    const translateY = useSharedValue(1000);
    const opacity = useSharedValue(0);
    const context = useSharedValue({ y: 0 });

    const closeSheet = (velocity = 0) => {
        'worklet';
        // Base closing duration is now longer
        const duration = velocity > 500 ? 300 : 500;
        opacity.value = withTiming(0, { duration });
        translateY.value = withTiming(1000, { duration }, () => {
            runOnJS(onClose)();
        });
    };

    useEffect(() => {
        if (isVisible) {
            opacity.value = withTiming(1, { duration: 200 }); // Faster backdrop
            translateY.value = withTiming(0, { 
                duration: 350, 
                easing: Easing.out(Easing.cubic) 
            }); // Smooth non-bouncy open
        } else {
            // Only trigger if not already hidden
            if (translateY.value < 1000) {
                opacity.value = withTiming(0, { duration: 400 });
                translateY.value = withTiming(1000, { duration: 500 }); // Slower smooth close
            }
        }
    }, [isVisible]);

    const gesture = Gesture.Pan()
        .onStart(() => {
            context.value = { y: translateY.value };
        })
        .onUpdate((event) => {
            translateY.value = Math.max(0, event.translationY + context.value.y);
        })
        .onEnd((event) => {
            if (translateY.value > 150 || event.velocityY > 500) {
                closeSheet(event.velocityY);
            } else {
                translateY.value = withTiming(0, { 
                    duration: 300, 
                    easing: Easing.out(Easing.cubic) 
                });
            }
        });

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const sheetStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    if (!isVisible && opacity.value === 0) return null;

    return (
        <Modal transparent visible={isVisible} animationType="none" onRequestClose={onClose}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <View className="flex-1 justify-end">
                    {/* Backdrop */}
                    <Animated.View 
                        style={[StyleSheet.absoluteFill, backdropStyle, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                    >
                        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
                    </Animated.View>

                    {/* Bottom Sheet */}
                    <GestureDetector gesture={gesture}>
                        <Animated.View 
                            style={[sheetStyle]}
                            className="bg-white rounded-t-[40px] px-8 pt-8 pb-12 items-center"
                        >
                            {/* Handle decoration */}
                            <View className="w-12 h-1 bg-[#E0E0E0] rounded-full mb-8" />

                            {/* Icon Header */}
                            <View className="w-20 h-20 bg-[#F2F2F2] rounded-full items-center justify-center mb-6">
                                <MaterialCommunityIcons name="arrow-right" size={38} color="#444444" />
                            </View>

                            {/* Confirmation Text */}
                            <Text className="text-[#1A1A1A] text-[20px] font-bold text-center leading-7 px-4 mb-10">
                                {message}
                            </Text>

                            {/* Confirm Button */}
                            <TouchableOpacity 
                                activeOpacity={0.8}
                                onPress={onConfirm}
                                className="w-full bg-[#0F7635] py-5 rounded-[28px] items-center"
                            >
                                <Text className="text-white text-lg font-bold">Confirm & Move</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </GestureDetector>
                </View>
            </GestureHandlerRootView>
        </Modal>
    );
};

export default ConfirmMoveBottomSheet;
