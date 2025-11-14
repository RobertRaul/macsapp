import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { Accessory } from '../types';

type AccessoryItemProps = {
    accessory: Accessory;
    onEdit: (accessory: Accessory) => void;
    onDelete: (id: number) => void;
};

export default function AccessoryItem({ accessory, onEdit, onDelete }: AccessoryItemProps) {
    const theme = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.name}>
                            {accessory.name}
                        </Text>
                        <Text variant="bodySmall" style={styles.type}>
                            Tipo: {accessory.type}
                        </Text>
                        <Chip
                            mode="outlined"
                            style={[
                                styles.chip,
                                { borderColor: accessory.status === 'Disponible' ? '#4caf50' : '#ff9800' }
                            ]}
                            textStyle={{ fontSize: 12 }}
                        >
                            {accessory.status}
                        </Chip>
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="pencil"
                            size={20}
                            onPress={() => onEdit(accessory)}
                        />
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(accessory.id!)}
                        />
                    </View>
                </View>

                {accessory.brand && (
                    <Text variant="bodyMedium" style={styles.info}>
                        Marca: {accessory.brand}
                    </Text>
                )}

                {accessory.model && (
                    <Text variant="bodyMedium" style={styles.info}>
                        Modelo: {accessory.model}
                    </Text>
                )}

                {accessory.serial_number && (
                    <Text variant="bodyMedium" style={styles.info}>
                        S/N: {accessory.serial_number}
                    </Text>
                )}

                {accessory.assigned_to && (
                    <Text variant="bodyMedium" style={styles.assignedTo}>
                        Asignado a: {accessory.assigned_to}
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
    name: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    type: {
        color: '#666',
        marginBottom: 8,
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
    assignedTo: {
        marginTop: 8,
        fontWeight: '600',
        color: '#1976d2',
    },
});