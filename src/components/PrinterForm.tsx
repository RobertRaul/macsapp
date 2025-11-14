import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, SegmentedButtons, Divider, Text } from 'react-native-paper';
import { useState } from 'react';
import { Printer } from '@/types';

type PrinterFormProps = {
    printer?: Printer;
    onSubmit: (printer: Omit<Printer, 'id'>) => void;
    onCancel: () => void;
};

export default function PrinterForm({ printer, onSubmit, onCancel }: PrinterFormProps) {
    const [brand, setBrand] = useState(printer?.brand || '');
    const [model, setModel] = useState(printer?.model || '');
    const [ipAddress, setIpAddress] = useState(printer?.ip_address || '');
    const [area, setArea] = useState(printer?.area || '');
    const [location, setLocation] = useState(printer?.location || '');
    const [status, setStatus] = useState(printer?.status || 'Activo');
    const [stock, setStock] = useState(printer?.stock?.toString() || '0');

    const handleSubmit = () => {
        if (!brand.trim() || !model.trim()) {
            return;
        }

        onSubmit({
            brand: brand.trim(),
            model: model.trim(),
            ip_address: ipAddress.trim() || undefined,
            area: area.trim() || undefined,
            location: location.trim() || undefined,
            status,
            stock: parseInt(stock) || 0,
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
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
                    placeholder="Ej: HP, Epson, Brother"
                />

                <TextInput
                    label="Modelo"
                    value={model}
                    onChangeText={setModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: LaserJet Pro M428fdw"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Configuracion de Red
                </Text>

                <TextInput
                    label="Direccion IP"
                    value={ipAddress}
                    onChangeText={setIpAddress}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: 192.168.1.100"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Ubicacion
                </Text>

                <TextInput
                    label="Area"
                    value={area}
                    onChangeText={setArea}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Administracion, Ventas"
                />

                <TextInput
                    label="Ubicacion"
                    value={location}
                    onChangeText={setLocation}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: Piso 2, Oficina 201"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Inventario
                </Text>

                <TextInput
                    label="Stock"
                    value={stock}
                    onChangeText={setStock}
                    mode="outlined"
                    keyboardType="numeric"
                    style={styles.input}
                    placeholder="0"
                />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Estado
                </Text>

                <SegmentedButtons
                    value={status}
                    onValueChange={setStatus}
                    buttons={[
                        {
                            value: 'Activo',
                            label: 'Activo',
                            icon: 'check-circle'
                        },
                        {
                            value: 'Inactivo',
                            label: 'Inactivo',
                            icon: 'close-circle'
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
                    {printer ? 'Actualizar' : 'Guardar'}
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