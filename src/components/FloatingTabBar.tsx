import { tabs } from '@/src/constants/data';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useEffect, useMemo, useState } from 'react';
import { LayoutChangeEvent, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    Easing,
    interpolateColor,
    useAnimatedProps,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ACTIVE_COLOR = '#000000';
const INACTIVE_COLOR = '#969696';

// Slightly longer duration for a smoother, slower move as requested
const TIMING_CONFIG = {
    duration: 300,
    easing: Easing.bezier(0.4, 0, 0.2, 1),
};

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedText = Animated.createAnimatedComponent(Text);

const FloatingTabBar = ({ state, navigation }: BottomTabBarProps) => {
    const insets = useSafeAreaInsets();
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    const tabWidth = (dimensions.width - 8) / state.routes.length;
    const translateX = useSharedValue(0);

    useEffect(() => {
        if (dimensions.width > 0) {
            translateX.value = withTiming(state.index * tabWidth, TIMING_CONFIG);
        }
    }, [state.index, tabWidth, dimensions.width]);

    const onLayout = (e: LayoutChangeEvent) => {
        const { width, height } = e.nativeEvent.layout;
        setDimensions({ width, height });
        // Initialize translateX to the current focused tab
        translateX.value = state.index * ((width - 8) / state.routes.length);
    };

    const animatedPillStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    return (
        <View
            className="absolute bottom-0 left-0 right-0 items-center px-5"
            style={{ paddingBottom: Math.max(insets.bottom, 12) }}
        >
            <View
                onLayout={onLayout}
                className="flex-row bg-[#1E1E1E] rounded-full py-1 px-1 items-center w-full max-w-[400px] shadow-lg elevation-3 relative"
            >
                {/* Sliding indicator background */}
                {dimensions.width > 0 && (
                    <Animated.View
                        style={[
                            animatedPillStyle,
                            {
                                position: 'absolute',
                                left: 4,
                                backgroundColor: '#FFFFFF',
                                width: tabWidth,
                                height: dimensions.height - 8,
                                borderRadius: 30,
                            }
                        ]}
                    />
                )}

                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;
                    const tab = tabs[index];

                    if (!tab) return null;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });
                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    return (
                        <TabItem
                            key={route.key}
                            icon={tab.icon}
                            isFocused={isFocused}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            label={tab.title}
                        />
                    );
                })}
            </View>
        </View>
    );
};

interface TabItemProps {
    icon: React.ComponentType<{ fill?: string; color?: string; width?: number; height?: number }>;
    isFocused: boolean;
    onPress: () => void;
    onLongPress: () => void;
    label: string;
}

const TabItem = ({ icon: Icon, isFocused, onPress, onLongPress, label }: TabItemProps) => {
    const active = useSharedValue(isFocused ? 1 : 0);
    const AnimatedIcon = useMemo(() => Animated.createAnimatedComponent(Icon), [Icon]);

    useEffect(() => {
        active.value = withTiming(isFocused ? 1 : 0, TIMING_CONFIG);
    }, [isFocused]);

    const animatedContentStyle = useAnimatedStyle(() => ({
        transform: [{ scale: 0.95 + active.value * 0.05 }],
    }));

    const animatedIconProps = useAnimatedProps(() => ({
        fill: interpolateColor(active.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
        // Some SVGs use 'color' prop instead of 'fill'
        color: interpolateColor(active.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR])
    }));

    const animatedTextStyle = useAnimatedStyle(() => ({
        color: interpolateColor(active.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
        fontFamily: isFocused ? 'Inter_700Bold' : 'Inter_500Medium'
    }));

    return (
        <AnimatedTouchable
            onPress={onPress}
            onLongPress={onLongPress}
            activeOpacity={0.7}
            className="flex-1 items-center justify-center py-3"
            style={animatedContentStyle}
        >
            <AnimatedIcon
                width={20}
                height={20}
                animatedProps={animatedIconProps}
            />
            <AnimatedText
                className="text-[10px] mt-0.5 font-inter"
                style={animatedTextStyle}
            >
                {label}
            </AnimatedText>

        </AnimatedTouchable>
    );
};

export default FloatingTabBar;


