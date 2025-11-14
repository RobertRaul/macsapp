import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Divider, Text } from 'react-native-paper';
import { useState } from 'react';
import { Toner } from '@/types';

type TonerFormProps = {
    toner?: Toner;
    onSubmit: (toner: Omit<Toner, 'id'>) => void;
    onCancel: () => void;
};

export default function TonerForm({ toner, onSubmit, onCancel }: TonerFormProps) {
    const [brand, setBrand] = useState(toner?.brand || '');
    const [printerModel, setPrinterModel] = useState(toner?.printer_model || '');
    const [tonerModel, setTonerModel] = useState(toner?.toner_model || '');
    const [stock, setStock] = useState(toner?.stock?.toString() || '0');
    const [minStock, setMinStock] = useState(toner?.min_stock?.toString() || '5');

    const handleSubmit = () => {
        if (!brand.trim() || !printerModel.trim() || !tonerModel.trim()) {
            return;
        }

        onSubmit({
            brand: brand.trim(),
            printer_model: printerModel.trim(),
            toner_model: tonerModel.trim(),
            stock: parseInt(stock) || 0,
            min_stock: parseInt(minStock) || 5,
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
                    Informacion del Toner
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
                    label="Modelo de Impresora"
                    value={printerModel}
                    onChangeText={setPrinterModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: LaserJet Pro M428fdw"
                />

                <TextInput
                    label="Modelo de Toner"
                    value={tonerModel}
                    onChangeText={setTonerModel}
                    mode="outlined"
                    style={styles.input}
                    placeholder="Ej: HP 58A, TINTA-544"
                />

                <Divider style={styles.divider} />

                <Text variant="labelLarge" style={styles.sectionTitle}>
                    Control de Inventario
                </Text>

                <TextInput
                    label="Stock Actual"
                    value={stock}
                    onChangeText={setStock}
                    mode="outlined"
                    keyboardType="numeric"
                    style={styles.input}
                    placeholder="0"
                />

                <TextInput
                    label="Stock Minimo"
                    value={minStock}
                    onChangeText={setMinStock}
                    mode="outlined"
                    keyboardType="numeric"
                    style={styles.input}
                    placeholder="5"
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
                    disabled={!brand.trim() || !printerModel.trim() || !tonerModel.trim()}
                >
                    {toner ? 'Actualizar' : 'Guardar'}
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