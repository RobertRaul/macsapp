import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, List, Portal, Modal, useTheme } from 'react-native-paper';
import { useState, useEffect } from 'react';
import { TonerChange, Printer, Toner } from '@/types';
import { printerService } from '@/database/printerService';
import { tonerService } from '@/database/tonerService';

type TonerChangeFormProps = {
    onSubmit: (change: Omit<TonerChange, 'id'>) => void;
    onCancel: () => void;
};

export default function TonerChangeForm({ onSubmit, onCancel }: TonerChangeFormProps) {
    const theme = useTheme();
    const [printers, setPrinters] = useState<Printer[]>([]);
    const [toners, setToners] = useState<Toner[]>([]);
    const [selectedPrinter, setSelectedPrinter] = useState<Printer | null>(null);
    const [selectedToner, setSelectedToner] = useState<Toner | null>(null);
    const [changeDate, setChangeDate] = useState(new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState('');
    const [showPrinterModal, setShowPrinterModal] = useState(false);
    const [showTonerModal, setShowTonerModal] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [printersData, tonersData] = await Promise.all([
                printerService.getAll(),
                tonerService.getAll()
            ]);
            setPrinters(printersData);
            setToners(tonersData);
        } catch (error) {
            console.error('Error loading data:', error);
        }
    };

    const handleSubmit = () => {
        if (!selectedPrinter || !selectedToner) {
            return;
        }

        onSubmit({
            printer_id: selectedPrinter.id!,
            toner_id: selectedToner.id!,
            change_date: changeDate,
            notes: notes.trim() || undefined,
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Seleccionar Impresora
                </Text>

                <TouchableOpacity onPress={() => setShowPrinterModal(true)}>
                    <View style={[styles.selector, { borderColor: theme.colors.outline }]}>
                        <Text variant="bodyLarge" style={selectedPrinter ? styles.selectedText : styles.placeholderText}>
                            {selectedPrinter ? `${selectedPrinter.brand} - ${selectedPrinter.model}` : 'Seleccione una impresora'}
                        </Text>
                    </View>
                </TouchableOpacity>

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Seleccionar Toner
                </Text>

                <TouchableOpacity onPress={() => setShowTonerModal(true)}>
                    <View style={[styles.selector, { borderColor: theme.colors.outline }]}>
                        <Text variant="bodyLarge" style={selectedToner ? styles.selectedText : styles.placeholderText}>
                            {selectedToner ? `${selectedToner.toner_model} (Stock: ${selectedToner.stock})` : 'Seleccione un toner'}
                        </Text>
                    </View>
                </TouchableOpacity>

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Fecha de Cambio
                </Text>

                <TextInput
                    label="Fecha"
                    value={changeDate}
                    onChangeText={setChangeDate}
                    mode="outlined"
                    style={styles.input}
                    placeholder="YYYY-MM-DD"
                />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Notas (Opcional)
                </Text>

                <TextInput
                    label="Notas"
                    value={notes}
                    onChangeText={setNotes}
                    mode="outlined"
                    multiline
                    numberOfLines={3}
                    style={styles.input}
                    placeholder="Observaciones sobre el cambio"
                />
            </ScrollView>

            <View style={styles.buttonContainer}>
                <Button
                    mode="outlined"
                    onPress={onCancel}
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                >
                    Cancelar
                </Button>
                <Button
                    mode="contained"
                    onPress={handleSubmit}
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                    disabled={!selectedPrinter || !selectedToner}
                >
                    Registrar
                </Button>
            </View>

            <Portal>
                <Modal
                    visible={showPrinterModal}
                    onDismiss={() => setShowPrinterModal(false)}
                    contentContainerStyle={[styles.listModal, { backgroundColor: theme.colors.surface }]}
                >
                    <Text variant="titleLarge" style={styles.modalTitle}>Seleccionar Impresora</Text>
                    <ScrollView style={styles.listContainer}>
                        {printers.map((printer) => (
                            <List.Item
                                key={printer.id}
                                title={`${printer.brand} - ${printer.model}`}
                                description={printer.area}
                                left={props => <List.Icon {...props} icon="printer" />}
                                onPress={() => {
                                    setSelectedPrinter(printer);
                                    setShowPrinterModal(false);
                                }}
                                style={styles.listItem}
                            />
                        ))}
                    </ScrollView>
                </Modal>
            </Portal>

            <Portal>
                <Modal
                    visible={showTonerModal}
                    onDismiss={() => setShowTonerModal(false)}
                    contentContainerStyle={[styles.listModal, { backgroundColor: theme.colors.surface }]}
                >
                    <Text variant="titleLarge" style={styles.modalTitle}>Seleccionar Toner</Text>
                    <ScrollView style={styles.listContainer}>
                        {toners.map((toner) => (
                            <List.Item
                                key={toner.id}
                                title={toner.toner_model}
                                description={`Para: ${toner.printer_model} | Stock: ${toner.stock}`}
                                left={props => <List.Icon {...props} icon="water" />}
                                onPress={() => {
                                    setSelectedToner(toner);
                                    setShowTonerModal(false);
                                }}
                                style={styles.listItem}
                            />
                        ))}
                    </ScrollView>
                </Modal>
            </Portal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingBottom: 80,
    },
    scrollView: {
        flexGrow: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    sectionTitle: {
        marginTop: 8,
        marginBottom: 12,
        fontWeight: '600',
        color: '#666',
    },
    selector: {
        borderWidth: 1,
        borderRadius: 4,
        padding: 16,
        marginBottom: 16,
        minHeight: 56,
        justifyContent: 'center',
    },
    selectedText: {
        color: '#000',
    },
    placeholderText: {
        color: '#999',
    },
    input: {
        marginBottom: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    button: {
        flex: 1,
    },
    buttonContent: {
        paddingVertical: 8,
    },
    listModal: {
        marginHorizontal: 20,
        marginVertical: 60,
        borderRadius: 12,
        padding: 20,
        maxHeight: '80%',
    },
    modalTitle: {
        marginBottom: 16,
        fontWeight: 'bold',
    },
    listContainer: {
        maxHeight: 400,
    },
    listItem: {
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
});