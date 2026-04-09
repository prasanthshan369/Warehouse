import React, { useEffect } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import StatsCard from './StatsCard';
import DashboardHeader from './DashboardHeader';
import { useDataStore } from '@/src/store/useDataStore';
import { HomeSkeletonList } from './HomeSkeleton';
import Loader from '../common/Loader';

const HomeView = () => {
    const router = useRouter();
    const { warehouseStats, statsLoading, statsError, fetchWarehouseStats } = useDataStore();

    useEffect(() => {
        fetchWarehouseStats();
    }, []);

    const handleStatPress = (id: string) => {
        if (id === 'picks') {
            router.push('/picker');
        } else if (id === 'packs') {
            router.push('/packer');
        }
    };

    return (
        <ScrollView 
            className="flex-1 px-5"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
        >
            {/* Header Section */}
            <DashboardHeader />

            {/* Loading State for Stats */}
            {statsLoading && !warehouseStats?.length ? (
                <HomeSkeletonList />
            ) : (
                <>
                    {/* Error State for Stats */}
                    {statsError && !warehouseStats?.length && (
                        <View className="mb-4 p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                            <Text className="text-red-400 text-center font-inter-medium">{statsError}</Text>
                        </View>
                    )}

                    {/* Statistics Cards */}
                    {warehouseStats?.map((stat) => (
                        <StatsCard
                            key={stat.id}
                            {...stat}
                            onPress={() => handleStatPress(stat.id)}
                        />
                    ))}
                </>
            )}
        </ScrollView>
    );
};

export default HomeView;
