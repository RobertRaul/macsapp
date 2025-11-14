import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, SegmentedButtons, Divider, Text } from 'react-native-paper';
import { useState } from 'react';
import { Laptop } from '@/types';

type LaptopFormProps = {
    laptop?: Laptop;
    onSubmit: (laptop: Omit<Laptop, 'id'>) => void;
    onCancel: () => void;
};

export default function LaptopForm({ laptop, onSubmit, onCancel }: LaptopFormProps) {
    const [brand, setBrand] = useState(laptop?.brand || '');
    const [model, setModel] = useState(laptop?.model || '');
    const [serialNumber, setSerialNumber] = useState(laptop?.serial_number || '');
    const [processor, setProcessor] = useState(laptop?.processor || '');
    const [ram, setRam] = useState(laptop?.ram || '');
    const [storage, setStorage] = useState(laptop?.storage || '');
    const [assignedTo, setAssignedTo] = useState(laptop?.assigned_to || '');
    const [status, setStatus] = useState(laptop?.status || 'Disponible');

    const handleSubmit = () => {
        if (!brand.trim() || !model.trim()) {
            return;
        }

        onSubmit({
            brand: brand.trim(),
            model: model.trim(),
            serial_number: serialNumber.trim() || undefined,
            processor: processor.trim() || undefined,
            ram: ram.trim() || undefined,
            storage: storage.trim() || undefined,
            assigned_to: assignedTo.trim() || undefined,
            status,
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
                    Informacion Basica
                </Text>

                <TextInput
                    label="Marca"
                    value={brand}
                    onChangeText={setBrand}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Dell, HP, Lenovo"
                />

                <TextInput
                    label="Modelo"
                    value={model}
                    onChangeText={setModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Latitude 5420, ThinkPad X1"
                />

                <TextInput
                    label="Numero de Serie"
                    value={serialNumber}
                    onChangeText={setSerialNumber}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Numero de serie"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Especificaciones
                </Text>

                <TextInput
                    label="Procesador"
                    value={processor}
                    onChangeText={setProcessor}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Intel Core i5-11th Gen"
                />

                <TextInput
                    label="RAM"
                    value={ram}
                    onChangeText={setRam}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: 8GB, 16GB"
                />

                <TextInput
                    label="Almacenamiento"
                    value={storage}
                    onChangeText={setStorage}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: 256GB SSD, 512GB SSD"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Asignacion
                </Text>

                <TextInput
                    label="Asignado a"
                    value={assignedTo}
                    onChangeText={setAssignedTo}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Nombre del usuario"
                />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Estado
                </Text>

                <SegmentedButtons
                    value={status}
                    onValueChange={setStatus}
                    buttons={[
                        {
                            value: 'Disponible',
                            label: 'Disponible',
                            icon: 'check-circle'
                        },
                        {
                            value: 'Asignado',
                            label: 'Asignado',
                            icon: 'account'
                        },
                        {
                            value: 'Mantenimiento',
                            label: 'Mantenimiento',
                            icon: 'wrench'
                        },
                    ]}
                    style={styles.segmentedButtons}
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
                    disabled={!brand.trim() || !model.trim()}
                >
                    {laptop ? 'Actualizar' : 'Guardar'}
                </Button>
            </View>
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
    input: {
        marginBottom: 16,
    },
    divider: {
        marginVertical: 16,
    },
    segmentedButtons: {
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
});