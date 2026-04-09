import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { WarehouseStat } from '@/src/api/types';

interface StatsCardProps extends WarehouseStat {
    onPress?: () => void;
}

const StatsCard = ({
    title,
    badge,
    value,
    label,
    itemsPerHr,
    activeHours,
    medsDelta,
    gradient,
    illustration,
    onPress,
}: StatsCardProps) => {
    const illustrationSource = illustration === 'picks'
        ? require('@/assets/images/picks_tool.png')
        : require('@/assets/images/packs_box.png');

    return (
        <TouchableOpacity 
            activeOpacity={0.9} 
            onPress={onPress}
            className="mb-6 shadow-xl shadow-black/10"
        >
            {badge && (
                <View 
                    className="absolute -top-3 right-4 z-10 px-3 py-1.5 flex-row items-center rounded-lg bg-wh-green"
                >
                    <Ionicons name="flag" size={13} color="white" />
                    <Text className="text-white text-[11px] ml-1.5 tracking-tight font-inter-bold">{badge}</Text>
                </View>
            )}
            
            <LinearGradient
                colors={gradient}
                style={{ borderRadius: 24 }}
                className="p-7 overflow-hidden min-h-[200px]"
            >
                {/* Decorative Circles backdrop */}
                <View 
                    style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                    className="absolute -right-8 -bottom-8 w-56 h-56 rounded-full" 
                />
                <View 
                    style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
                    className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full" 
                />

                <View className="flex-1 justify-between relative z-10">
                    <View>
                        <Text className="text-white text-2xl tracking-tight opacity-95 font-inter-bold">{title}</Text>
                    </View>

                    <View className="mt-8 mb-4">
                        <View className="flex-row items-baseline">
                            <Text className="text-white text-6xl font-inter-extrabold">{value}</Text>
                            <Text className="text-white/90 text-2xl font-inter-semibold ml-2.5">{label}</Text>
                        </View>
                    </View>

                    <View className="gap-y-1.5">
                        <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={15} color="rgba(255,255,255,0.9)" />
                            <Text className="text-white/90 text-[13px] font-inter-medium ml-2">
                                {itemsPerHr} items/hr • {activeHours}h active
                            </Text>
                        </View>
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="pill" size={15} color="rgba(255,255,255,0.9)" />
                            <Text className="text-white/90 text-[13px] font-inter-medium ml-2">
                                {medsDelta} Meds
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Illustration */}
                <Image 
                    source={illustrationSource}
                    className="absolute -right-2 -bottom-2 w-48 h-48"
                    resizeMode="contain"
                />

            </LinearGradient>
        </TouchableOpacity>
    );
};


export default React.memo(StatsCard);
