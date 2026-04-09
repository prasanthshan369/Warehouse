import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { USER_DATA } from '@/src/constants/data';

const DashboardHeader = () => {
    return (
        <View className="flex-row items-center justify-between mb-8 mt-2">
            <View>
                <Text className="text-[28px] text-[#1A1A1A] leading-tight font-inter-bold tracking-tight">
                    Welcome, {USER_DATA.name}
                </Text>
                <Text className="text-sm text-[#6A6A6A] mt-1.5 font-inter-medium">
                    Shift • {USER_DATA.shift}
                </Text>
            </View>
            <TouchableOpacity
                className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm border border-black/5"
            // activeOpacity={0.7}
            >
                <Ionicons name="notifications" size={22} color="#1A1A1A" />
            </TouchableOpacity>
        </View>
    );
};

export default DashboardHeader;
