import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, SegmentedButtons, Divider, Text } from 'react-native-paper';
import { useState } from 'react';
import { Smartphone } from '@/types';

type SmartphoneFormProps = {
    smartphone?: Smartphone;
    onSubmit: (smartphone: Omit<Smartphone, 'id'>) => void;
    onCancel: () => void;
};

export default function SmartphoneForm({ smartphone, onSubmit, onCancel }: SmartphoneFormProps) {
    const [model, setModel] = useState(smartphone?.model || '');
    const [imei, setImei] = useState(smartphone?.imei || '');
    const [serialNumber, setSerialNumber] = useState(smartphone?.serial_number || '');
    const [assignedTo, setAssignedTo] = useState(smartphone?.assigned_to || '');
    const [status, setStatus] = useState(smartphone?.status || 'Disponible');

    const handleSubmit = () => {
        if (!model.trim()) {
            return;
        }

        onSubmit({
            model: model.trim(),
            imei: imei.trim() || undefined,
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
                    Informacion del Dispositivo
                </Text>

                <TextInput
                    label="Modelo"
                    value={model}
                    onChangeText={setModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Samsung Galaxy A15, iPhone 13"
                />

                <TextInput
                    label="IMEI"
                    value={imei}
                    onChangeText={setImei}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Numero IMEI"
                    keyboardType="numeric"
                />

                <TextInput
                    label="Numero de Serie"
                    value={serialNumber}
                    onChangeText={setSerialNumber}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Numero de serie del dispositivo"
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
                    disabled={!model.trim()}
                >
                    {smartphone ? 'Actualizar' : 'Guardar'}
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