import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { Smartphone } from '@/types';

type SmartphoneItemProps = {
    smartphone: Smartphone;
    onEdit: (smartphone: Smartphone) => void;
    onDelete: (id: number) => void;
};

export default function SmartphoneItem({ smartphone, onEdit, onDelete }: SmartphoneItemProps) {
    const theme = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.model}>
                            {smartphone.model}
                        </Text>
                        <Chip
                            mode="outlined"
                            style={[
                                styles.chip,
                                { borderColor: smartphone.status === 'Disponible' ? '#4caf50' : '#ff9800' }
                            ]}
                            textStyle={{ fontSize: 12 }}
                        >
                            {smartphone.status}
                        </Chip>
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="pencil"
                            size={20}
                            onPress={() => onEdit(smartphone)}
                        />
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(smartphone.id!)}
                        />
                    </View>
                </View>

                {smartphone.imei && (
                    <Text variant="bodyMedium" style={styles.info}>
                        IMEI: {smartphone.imei}
                    </Text>
                )}

                {smartphone.serial_number && (
                    <Text variant="bodyMedium" style={styles.info}>
                        S/N: {smartphone.serial_number}
                    </Text>
                )}

                {smartphone.assigned_to && (
                    <Text variant="bodyMedium" style={styles.assignedTo}>
                        Asignado a: {smartphone.assigned_to}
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
    model: {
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
    assignedTo: {
        marginTop: 8,
        fontWeight: '600',
        color: '#1976d2',
    },
});