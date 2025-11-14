import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, SegmentedButtons, Divider, Text } from 'react-native-paper';
import { useState } from 'react';
import { Accessory } from '@/types';

type AccessoryFormProps = {
    accessory?: Accessory;
    onSubmit: (accessory: Omit<Accessory, 'id'>) => void;
    onCancel: () => void;
};

export default function AccessoryForm({ accessory, onSubmit, onCancel }: AccessoryFormProps) {
    const [name, setName] = useState(accessory?.name || '');
    const [type, setType] = useState(accessory?.type || '');
    const [brand, setBrand] = useState(accessory?.brand || '');
    const [model, setModel] = useState(accessory?.model || '');
    const [serialNumber, setSerialNumber] = useState(accessory?.serial_number || '');
    const [assignedTo, setAssignedTo] = useState(accessory?.assigned_to || '');
    const [status, setStatus] = useState(accessory?.status || 'Disponible');

    const handleSubmit = () => {
        if (!name.trim() || !type.trim()) {
            return;
        }

        onSubmit({
            name: name.trim(),
            type: type.trim(),
            brand: brand.trim() || undefined,
            model: model.trim() || undefined,
            serial_number: serialNumber.trim() || undefined,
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
                    Informacion del Accesorio
                </Text>

                <TextInput
                    label="Nombre"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Mouse inalambrico, Teclado USB"
                />

                <TextInput
                    label="Tipo"
                    value={type}
                    onChangeText={setType}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Mouse, Teclado, Monitor, Cable"
                />

                <TextInput
                    label="Marca"
                    value={brand}
                    onChangeText={setBrand}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Logitech, HP, Dell"
                />

                <TextInput
                    label="Modelo"
                    value={model}
                    onChangeText={setModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Modelo del accesorio"
                />

                <TextInput
                    label="Numero de Serie"
                    value={serialNumber}
                    onChangeText={setSerialNumber}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Numero de serie (opcional)"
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
                    disabled={!name.trim() || !type.trim()}
                >
                    {accessory ? 'Actualizar' : 'Guardar'}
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