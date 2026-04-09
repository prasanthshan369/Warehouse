import React from 'react';
import { View, Text, ActivityIndicator, ViewStyle } from 'react-native';

interface LoaderProps {
    message?: string;
    size?: 'small' | 'large';
    color?: string;
    style?: ViewStyle;
    fullScreen?: boolean;
}

const Loader = ({ 
    message = 'Loading...', 
    size = 'large', 
    color = '#8A84FF',
    style,
    fullScreen = false
}: LoaderProps) => {
    return (
        <View 
            className={`items-center justify-center py-20 ${fullScreen ? 'flex-1 h-full' : ''}`}
            style={style}
        >
            <ActivityIndicator size={size} color={color} />
            {message && (
                <Text className="mt-4 text-[#6A6A6A] font-inter-medium text-center">
                    {message}
                </Text>
            )}
        </View>
    );
};

export default Loader;
