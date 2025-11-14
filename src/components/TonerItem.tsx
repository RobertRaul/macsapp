import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { Toner } from '@/types';

type TonerItemProps = {
    toner: Toner;
    onEdit: (toner: Toner) => void;
    onDelete: (id: number) => void;
};

export default function TonerItem({ toner, onEdit, onDelete }: TonerItemProps) {
    const theme = useTheme();
    const isLowStock = toner.stock <= toner.min_stock;

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.brand}>
                            {toner.brand} - {toner.toner_model}
                        </Text>
                        <Text variant="bodySmall" style={styles.printerModel}>
                            Para: {toner.printer_model}
                        </Text>
                        {isLowStock && (
                            <Chip
                                mode="flat"
                                style={[styles.chip, { backgroundColor: '#ffebee' }]}
                                textStyle={{ color: '#c62828', fontSize: 12 }}
                                icon="alert"
                            >
                                Stock Bajo
                            </Chip>
                        )}
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="pencil"
                            size={20}
                            onPress={() => onEdit(toner)}
                        />
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(toner.id!)}
                        />
                    </View>
                </View>

                <View style={styles.stockContainer}>
                    <View style={styles.stockItem}>
                        <Text variant="labelSmall" style={styles.label}>Stock Actual</Text>
                        <Text
                            variant="titleLarge"
                            style={[
                                styles.stockValue,
                                { color: isLowStock ? '#c62828' : '#2e7d32' }
                            ]}
                        >
                            {toner.stock}
                        </Text>
                    </View>
                    <View style={styles.stockItem}>
                        <Text variant="labelSmall" style={styles.label}>Stock Minimo</Text>
                        <Text variant="titleLarge" style={styles.stockValue}>
                            {toner.min_stock}
                        </Text>
                    </View>
                </View>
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
        marginBottom: 12,
    },
    headerLeft: {
        flex: 1,
    },
    brand: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    printerModel: {
        color: '#666',
        marginBottom: 4,
    },
    chip: {
        alignSelf: 'flex-start',
        height: 24,
        marginTop: 4,
    },
    actions: {
        flexDirection: 'row',
        marginLeft: 8,
    },
    stockContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    stockItem: {
        alignItems: 'center',
    },
    label: {
        color: '#666',
        marginBottom: 4,
    },
    stockValue: {
        fontWeight: 'bold',
    },
});