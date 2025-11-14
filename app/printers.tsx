import {useState, useEffect} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {FAB, Searchbar, Portal, Modal, Text, useTheme} from 'react-native-paper';
import ScreenContainer from '../src/components/ScreenContainer';
import PrinterItem from '../src/components/PrinterItem';
import PrinterForm from '../src/components/PrinterForm';
import {printerService} from '@/database/printerService';
import {Printer} from '@/types';

export default function PrintersScreen() {
    const theme = useTheme();
    const [printers, setPrinters] = useState<Printer[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingPrinter, setEditingPrinter] = useState<Printer | undefined>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadPrinters();
    }, []);

    const loadPrinters = async () => {
        try {
            setLoading(true);
            const data = await printerService.getAll();
            setPrinters(data);
        } catch (error) {
            console.error('Error loading printers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadPrinters();
        } else {
            try {
                const results = await printerService.search(query);
                setPrinters(results);
            } catch (error) {
                console.error('Error searching printers:', error);
            }
        }
    };

    const handleAdd = () => {
        setEditingPrinter(undefined);
        setShowModal(true);
    };

    const handleEdit = (printer: Printer) => {
        setEditingPrinter(printer);
        setShowModal(true);
    };

    const handleDelete = async (id: number) => {
        try {
            await printerService.delete(id);
            loadPrinters();
        } catch (error) {
            console.error('Error deleting printer:', error);
        }
    };

    const handleSubmit = async (printer: Omit<Printer, 'id'>) => {
        try {
            if (editingPrinter) {
                await printerService.update(editingPrinter.id!, printer);
            } else {
                await printerService.create(printer);
            }
            setShowModal(false);
            setEditingPrinter(undefined);
            loadPrinters();
        } catch (error) {
            console.error('Error saving printer:', error);
        }
    };

    const handleCancel = () => {
        setShowModal(false);
        setEditingPrinter(undefined);
    };

    return (
        <>
            <ScreenContainer>
                <Searchbar
                    placeholder="Buscar impresoras..."
                    onChangeText={handleSearch}
                    value={searchQuery}
                    style={styles.searchbar}
                />

                {printers.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text variant="bodyLarge" style={styles.emptyText}>
                            No hay impresoras registradas
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={printers}
                        keyExtractor={(item) => item.id!.toString()}
                        renderItem={({item}) => (
                            <PrinterItem
                                printer={item}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        )}
                        refreshing={loading}
                        onRefresh={loadPrinters}
                    />
                )}

                <FAB
                    icon="plus"
                    style={[styles.fab, {backgroundColor: theme.colors.primary}]}
                    onPress={handleAdd}
                />
            </ScreenContainer>

            <Portal>
                <Modal
                    visible={showModal}
                    onDismiss={handleCancel}
                    contentContainerStyle={styles.modalContainer}
                >
                    <View style={[styles.modalContent, {backgroundColor: theme.colors.surface}]}>
                        <View style={styles.modalHeader}>
                            <Text variant="headlineSmall" style={styles.modalTitle}>
                                {editingPrinter ? 'Editar Impresora' : 'Nueva Impresora'}
                            </Text>
                        </View>
                        <View style={styles.formContainer}>
                            <PrinterForm
                                printer={editingPrinter}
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