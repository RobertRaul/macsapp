import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { Printer } from '@/types';

type PrinterItemProps = {
    printer: Printer;
    onEdit: (printer: Printer) => void;
    onDelete: (id: number) => void;
};

export default function PrinterItem({ printer, onEdit, onDelete }: PrinterItemProps) {
    const theme = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.brand}>
                            {printer.brand} - {printer.model}
                        </Text>
                        <Chip
                            mode="outlined"
                            style={[
                                styles.chip,
                                { borderColor: printer.status === 'Activo' ? '#4caf50' : '#f44336' }
                            ]}
                            textStyle={{ fontSize: 12 }}
                        >
                            {printer.status}
                        </Chip>
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="pencil"
                            size={20}
                            onPress={() => onEdit(printer)}
                        />
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(printer.id!)}
                        />
                    </View>
                </View>

                {printer.ip_address && (
                    <Text variant="bodyMedium" style={styles.info}>
                        IP: {printer.ip_address}
                    </Text>
                )}

                {printer.area && (
                    <Text variant="bodyMedium" style={styles.info}>
                        Area: {printer.area}
                    </Text>
                )}

                {printer.location && (
                    <Text variant="bodyMedium" style={styles.info}>
                        Ubicacion: {printer.location}
                    </Text>
                )}

                <Text variant="bodyMedium" style={styles.info}>
                    Stock: {printer.stock}
                </Text>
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
});