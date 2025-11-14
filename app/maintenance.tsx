import { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { FAB, Searchbar, Portal, Modal, Text, useTheme, SegmentedButtons } from 'react-native-paper';
import ScreenContainer from '../src/components/ScreenContainer';
import TonerChangeItem from '../src/components/TonerChangeItem';
import DrumChangeItem from '../src/components/DrumChangeItem';
import TonerChangeForm from '../src/components/TonerChangeForm';
import DrumChangeForm from '../src/components/DrumChangeForm';
import { maintenanceService } from '@/database/maintenanceService';
import { TonerChange, DrumChange } from '@/types';

export default function MaintenanceScreen() {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState('toner');
    const [tonerChanges, setTonerChanges] = useState<any[]>([]);
    const [drumChanges, setDrumChanges] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        try {
            setLoading(true);
            if (activeTab === 'toner') {
                const data = await maintenanceService.getAllTonerChanges();
                setTonerChanges(data);
            } else {
                const data = await maintenanceService.getAllDrumChanges();
                setDrumChanges(data);
            }
        } catch (error) {
            console.error('Error loading maintenance data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadData();
        } else {
            try {
                if (activeTab === 'toner') {
                    const results = await maintenanceService.searchTonerChanges(query);
                    setTonerChanges(results);
                } else {
                    const results = await maintenanceService.searchDrumChanges(query);
                    setDrumChanges(results);
                }
            } catch (error) {
                console.error('Error searching:', error);
            }
        }
    };

    const handleAdd = () => {
        setShowModal(true);
    };

    const handleDeleteToner = async (id: number) => {
        try {
            await maintenanceService.deleteTonerChange(id);
            loadData();
        } catch (error) {
            console.error('Error deleting toner change:', error);
        }
    };

    const handleDeleteDrum = async (id: number) => {
        try {
            await maintenanceService.deleteDrumChange(id);
            loadData();
        } catch (error) {
            console.error('Error deleting drum change:', error);
        }
    };

    const handleSubmitToner = async (change: Omit<TonerChange, 'id'>) => {
        try {
            await maintenanceService.createTonerChange(change);
            setShowModal(false);
            loadData();
        } catch (error) {
            console.error('Error saving toner change:', error);
        }
    };

    const handleSubmitDrum = async (change: Omit<DrumChange, 'id'>) => {
        try {
            await maintenanceService.createDrumChange(change);
            setShowModal(false);
            loadData();
        } catch (error) {
            console.error('Error saving drum change:', error);
        }
    };

    const handleCancel = () => {
        setShowModal(false);
    };

    const currentData = activeTab === 'toner' ? tonerChanges : drumChanges;

    return (
        <>
            <ScreenContainer>
                <SegmentedButtons
                    value={activeTab}
                    onValueChange={setActiveTab}
                    buttons={[
                        { value: 'toner', label: 'Toner', icon: 'printer' },
                        { value: 'drum', label: 'Tambor', icon: 'cylinder' },
                    ]}
                    style={styles.tabs}
                />

                <Searchbar
                    placeholder={`Buscar cambios de ${activeTab === 'toner' ? 'toner' : 'tambor'}...`}
                    onChangeText={handleSearch}
                    value={searchQuery}
                    style={styles.searchbar}
                />

                {currentData.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text variant="bodyLarge" style={styles.emptyText}>
                            No hay registros de {activeTab === 'toner' ? 'cambios de toner' : 'cambios de tambor'}
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={currentData}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                            activeTab === 'toner' ? (
                                <TonerChangeItem
                                    change={item}
                                    onDelete={handleDeleteToner}
                                />
                            ) : (
                                <DrumChangeItem
                                    change={item}
                                    onDelete={handleDeleteDrum}
                                />
                            )
                        )}
                        refreshing={loading}
                        onRefresh={loadData}
                    />
                )}

                <FAB
                    icon="plus"
                    label={`Registrar ${activeTab === 'toner' ? 'Toner' : 'Tambor'}`}
                    style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                    onPress={handleAdd}
                />
            </ScreenContainer>

            <Portal>
                <Modal
                    visible={showModal}
                    onDismiss={handleCancel}
                    contentContainerStyle={styles.modalContainer}
                >
                    <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
                        <View style={styles.modalHeader}>
                            <Text variant="headlineSmall" style={styles.modalTitle}>
                                {activeTab === 'toner' ? 'Registrar Cambio de Toner' : 'Registrar Cambio de Tambor'}
                            </Text>
                        </View>
                        <View style={styles.formContainer}>
                            {activeTab === 'toner' ? (
                                <TonerChangeForm
                                    onSubmit={handleSubmitToner}
                                    onCancel={handleCancel}
                                />
                            ) : (
                                <DrumChangeForm
                                    onSubmit={handleSubmitDrum}
                                    onCancel={handleCancel}
                                />
                            )}
                        </View>
                    </View>
                </Modal>
            </Portal>
        </>
    );
}

const styles = StyleSheet.create({
    tabs: {
        marginBottom: 16,
    },
    searchbar: {
        marginBottom: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        color: '#999',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    modalContent: {
        borderRadius: 16,
        width: '100%',
        maxHeight: 600,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    modalHeader: {
        padding: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    modalTitle: {
        fontWeight: 'bold',
    },
    formContainer: {
        padding: 20,
        maxHeight: 500,
    },
});