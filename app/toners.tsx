import { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { FAB, Searchbar, Portal, Modal, Text, useTheme, SegmentedButtons } from 'react-native-paper';
import ScreenContainer from '../src/components/ScreenContainer';
import TonerItem from '../src/components/TonerItem';
import TonerForm from '../src/components/TonerForm';
import { tonerService } from '@/database/tonerService';
import { Toner } from '@/types';

export default function TonersScreen() {
    const theme = useTheme();
    const [toners, setToners] = useState<Toner[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingToner, setEditingToner] = useState<Toner | undefined>();
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        loadToners();
    }, [filter]);

    const loadToners = async () => {
        try {
            setLoading(true);
            let data: Toner[];

            if (filter === 'low') {
                data = await tonerService.getLowStock();
            } else {
                data = await tonerService.getAll();
            }

            setToners(data);
        } catch (error) {
            console.error('Error loading toners:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadToners();
        } else {
            try {
                const results = await tonerService.search(query);
                setToners(results);
            } catch (error) {
                console.error('Error searching toners:', error);
            }
        }
    };

    const handleAdd = () => {
        setEditingToner(undefined);
        setShowModal(true);
    };

    const handleEdit = (toner: Toner) => {
        setEditingToner(toner);
        setShowModal(true);
    };

    const handleDelete = async (id: number) => {
        try {
            await tonerService.delete(id);
            loadToners();
        } catch (error) {
            console.error('Error deleting toner:', error);
        }
    };

    const handleSubmit = async (toner: Omit<Toner, 'id'>) => {
        try {
            if (editingToner) {
                await tonerService.update(editingToner.id!, toner);
            } else {
                await tonerService.create(toner);
            }
            setShowModal(false);
            setEditingToner(undefined);
            loadToners();
        } catch (error) {
            console.error('Error saving toner:', error);
        }
    };

    const handleCancel = () => {
        setShowModal(false);
        setEditingToner(undefined);
    };

    return (
        <>
            <ScreenContainer>
                <Searchbar
                    placeholder="Buscar toners..."
                    onChangeText={handleSearch}
                    value={searchQuery}
                    style={styles.searchbar}
                />

                <SegmentedButtons
                    value={filter}
                    onValueChange={setFilter}
                    buttons={[
                        { value: 'all', label: 'Todos' },
                        { value: 'low', label: 'Stock Bajo', icon: 'alert' },
                    ]}
                    style={styles.filter}
                />

                {toners.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text variant="bodyLarge" style={styles.emptyText}>
                            {filter === 'low'
                                ? 'No hay toners con stock bajo'
                                : 'No hay toners registrados'}
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={toners}
                        keyExtractor={(item) => item.id!.toString()}
                        renderItem={({ item }) => (
                            <TonerItem
                                toner={item}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        )}
                        refreshing={loading}
                        onRefresh={loadToners}
                    />
                )}

                <FAB
                    icon="plus"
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
                                {editingToner ? 'Editar Toner' : 'Nuevo Toner'}
                            </Text>
                        </View>
                        <View style={styles.formContainer}>
                            <TonerForm
                                toner={editingToner}
                                onSubmit={handleSubmit}
                                onCancel={handleCancel}
                            />
                        </View>
                    </View>
                </Modal>
            </Portal>
        </>
    );
}

const styles = StyleSheet.create({
    searchbar: {
        marginBottom: 16,
    },
    filter: {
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