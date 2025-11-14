import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { Laptop } from '../types';

type LaptopItemProps = {
    laptop: Laptop;
    onEdit: (laptop: Laptop) => void;
    onDelete: (id: number) => void;
};

export default function LaptopItem({ laptop, onEdit, onDelete }: LaptopItemProps) {
    const theme = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.brand}>
                            {laptop.brand} - {laptop.model}
                        </Text>
                        <Chip
                            mode="outlined"
                            style={[
                                styles.chip,
                                { borderColor: laptop.status === 'Disponible' ? '#4caf50' : '#ff9800' }
                            ]}
                            textStyle={{ fontSize: 12 }}
                        >
                            {laptop.status}
                        </Chip>
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="pencil"
                            size={20}
                            onPress={() => onEdit(laptop)}
                        />
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(laptop.id!)}
                        />
                    </View>
                </View>

                {laptop.serial_number && (
                    <Text variant="bodyMedium" style={styles.info}>
                        S/N: {laptop.serial_number}
                    </Text>
                )}

                <View style={styles.specs}>
                    {laptop.processor && (
                        <Text variant="bodySmall" style={styles.spec}>
                            CPU: {laptop.processor}
                        </Text>
                    )}
                    {laptop.ram && (
                        <Text variant="bodySmall" style={styles.spec}>
                            RAM: {laptop.ram}
                        </Text>
                    )}
                    {laptop.storage && (
                        <Text variant="bodySmall" style={styles.spec}>
                            Almacenamiento: {laptop.storage}
                        </Text>
                    )}
                </View>

                {laptop.assigned_to && (
                    <Text variant="bodyMedium" style={styles.assignedTo}>
                        Asignado a: {laptop.assigned_to}
                    </Text>
                )}
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    headerLeft: {
        flex: 1,
    },
    brand: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    chip: {
        alignSelf: 'flex-start',
        height: 24,
    },
    actions: {
        flexDirection: 'row',
        marginLeft: 8,
    },
    info: {
        marginTop: 4,
        color: '#666',
    },
    specs: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    spec: {
        marginTop: 2,
        color: '#666',
    },
    assignedTo: {
        marginTop: 8,
        fontWeight: '600',
        color: '#1976d2',
    },
});