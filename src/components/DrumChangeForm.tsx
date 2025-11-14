import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, List, Portal, Modal, useTheme } from 'react-native-paper';
import { useState, useEffect } from 'react';
import { DrumChange, Printer } from '@/types';
import { printerService } from '@/database/printerService';

type DrumChangeFormProps = {
    onSubmit: (change: Omit<DrumChange, 'id'>) => void;
    onCancel: () => void;
};

export default function DrumChangeForm({ onSubmit, onCancel }: DrumChangeFormProps) {
    const theme = useTheme();
    const [printers, setPrinters] = useState<Printer[]>([]);
    const [selectedPrinter, setSelectedPrinter] = useState<Printer | null>(null);
    const [drumModel, setDrumModel] = useState('');
    const [changeDate, setChangeDate] = useState(new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState('');
    const [showPrinterModal, setShowPrinterModal] = useState(false);

    useEffect(() => {
        loadPrinters();
    }, []);

    const loadPrinters = async () => {
        try {
            const data = await printerService.getAll();
            setPrinters(data);
        } catch (error) {
            console.error('Error loading printers:', error);
        }
    };

    const handleSubmit = () => {
        if (!selectedPrinter || !drumModel.trim()) {
            return;
        }

        onSubmit({
            printer_id: selectedPrinter.id!,
            drum_model: drumModel.trim(),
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
                    Modelo de Tambor
                </Text>

                <TextInput
                    label="Modelo de Tambor"
                    value={drumModel}
                    onChangeText={setDrumModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: DR-2400, DR-3300"
                />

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
                    disabled={!selectedPrinter || !drumModel.trim()}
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