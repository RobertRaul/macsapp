import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, useTheme, IconButton, Divider, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useThemeStore } from '../src/store/themeStore';
import { useState, useEffect } from 'react';
import { dashboardService } from '@/database/dashboardService';
import StatCard from '../src/components/StatCard';

export default function HomeScreen() {
    const router = useRouter();
    const theme = useTheme();
    const { isDark, toggleTheme } = useThemeStore();

    const [printerStats, setPrinterStats] = useState({ total: 0, active: 0, inactive: 0 });
    const [tonerStats, setTonerStats] = useState({ total: 0, lowStock: 0, totalStock: 0 });
    const [maintenanceStats, setMaintenanceStats] = useState({
        totalTonerChanges: 0,
        totalDrumChanges: 0,
        recentTonerChanges: 0,
        recentDrumChanges: 0
    });
    const [assetStats, setAssetStats] = useState({
        totalSmartphones: 0,
        totalLaptops: 0,
        totalAccessories: 0,
        assignedSmartphones: 0,
        assignedLaptops: 0,
        totalAssets: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setLoading(true);
            const [printers, toners, maintenance, assets] = await Promise.all([
                dashboardService.getPrinterStats(),
                dashboardService.getTonerStats(),
                dashboardService.getMaintenanceStats(),
                dashboardService.getAssetStats(),
            ]);

            setPrinterStats(printers);
            setTonerStats(toners);
            setMaintenanceStats(maintenance);
            setAssetStats(assets);
        } catch (error) {
            console.error('Error loading stats:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Title style={styles.mainTitle}>Dashboard</Title>
                <IconButton
                    icon={isDark ? 'weather-sunny' : 'weather-night'}
                    size={28}
                    onPress={toggleTheme}
                />
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.content}>

                    {/* Sección de Impresoras */}
                    <View style={styles.section}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Impresoras
                        </Text>
                        <View style={styles.statsRow}>
                            <StatCard
                                title="Total"
                                value={printerStats.total}
                                color="#2196f3"
                            />
                            <StatCard
                                title="Activas"
                                value={printerStats.active}
                                color="#4caf50"
                            />
                            <StatCard
                                title="Inactivas"
                                value={printerStats.inactive}
                                color="#f44336"
                            />
                        </View>
                        <Button
                            mode="outlined"
                            onPress={() => router.push('/printers')}
                            style={styles.sectionButton}
                        >
                            Ver Impresoras
                        </Button>
                    </View>

                    <Divider style={styles.divider} />

                    {/* Sección de Toners */}
                    <View style={styles.section}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Inventario de Toners
                        </Text>
                        <View style={styles.statsRow}>
                            <StatCard
                                title="Tipos"
                                value={tonerStats.total}
                                subtitle="Diferentes modelos"
                                color="#9c27b0"
                            />
                            <StatCard
                                title="Stock Total"
                                value={tonerStats.totalStock}
                                subtitle="Unidades"
                                color="#2196f3"
                            />
                        </View>
                        {tonerStats.lowStock > 0 && (
                            <Card style={[styles.alertCard, { backgroundColor: '#fff3e0' }]}>
                                <Card.Content>
                                    <View style={styles.alertContent}>
                                        <Text variant="titleMedium" style={{ color: '#e65100' }}>
                                            Alerta de Stock Bajo
                                        </Text>
                                        <Text variant="bodyMedium" style={{ color: '#ef6c00', marginTop: 4 }}>
                                            {tonerStats.lowStock} toner(es) requieren reposicion
                                        </Text>
                                    </View>
                                </Card.Content>
                            </Card>
                        )}
                        <Button
                            mode="outlined"
                            onPress={() => router.push('/toners')}
                            style={styles.sectionButton}
                        >
                            Ver Toners
                        </Button>
                    </View>

                    <Divider style={styles.divider} />

                    {/* Sección de Mantenimiento */}
                    <View style={styles.section}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Mantenimiento
                        </Text>
                        <View style={styles.statsRow}>
                            <StatCard
                                title="Cambios de Toner"
                                value={maintenanceStats.totalTonerChanges}
                                subtitle={`${maintenanceStats.recentTonerChanges} ultimos 30 dias`}
                                color="#ff9800"
                            />
                            <StatCard
                                title="Cambios de Tambor"
                                value={maintenanceStats.totalDrumChanges}
                                subtitle={`${maintenanceStats.recentDrumChanges} ultimos 30 dias`}
                                color="#ff5722"
                            />
                        </View>
                        <Button
                            mode="outlined"
                            onPress={() => router.push('/maintenance')}
                            style={styles.sectionButton}
                        >
                            Ver Mantenimiento
                        </Button>
                    </View>

                    <Divider style={styles.divider} />

                    {/* Sección de Activos */}
                    <View style={styles.section}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Activos del Sistema
                        </Text>
                        <View style={styles.statsRow}>
                            <StatCard
                                title="Total Activos"
                                value={assetStats.totalAssets}
                                color="#00bcd4"
                            />
                            <StatCard
                                title="Smartphones"
                                value={assetStats.totalSmartphones}
                                subtitle={`${assetStats.assignedSmartphones} asignados`}
                                color="#009688"
                            />
                            <StatCard
                                title="Laptops"
                                value={assetStats.totalLaptops}
                                subtitle={`${assetStats.assignedLaptops} asignadas`}
                                color="#3f51b5"
                            />
                        </View>
                        <View style={styles.statsRow}>
                            <StatCard
                                title="Accesorios"
                                value={assetStats.totalAccessories}
                                color="#607d8b"
                            />
                        </View>
                        <Button
                            mode="outlined"
                            onPress={() => router.push('/assets')}
                            style={styles.sectionButton}
                        >
                            Ver Activos
                        </Button>
                    </View>

                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
    section: {
        marginBottom: 8,
    },
    sectionTitle: {
        fontWeight: '600',
        marginBottom: 12,
    },
    statsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBottom: 12,
    },
    sectionButton: {
        marginTop: 8,
    },
    divider: {
        marginVertical: 20,
    },
    alertCard: {
        marginBottom: 12,
    },
    alertContent: {
        flexDirection: 'column',
    },
});