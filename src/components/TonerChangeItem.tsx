import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton, useTheme, Chip } from 'react-native-paper';
import { format } from 'date-fns';

type TonerChangeItemProps = {
    change: any;
    onDelete: (id: number) => void;
};

export default function TonerChangeItem({ change, onDelete }: TonerChangeItemProps) {
    const theme = useTheme();

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.title}>
                            {change.printer_name}
                        </Text>
                        <Text variant="bodyMedium" style={styles.tonerModel}>
                            Toner: {change.toner_model}
                        </Text>
                        <Chip
                            mode="outlined"
                            style={styles.chip}
                            textStyle={{ fontSize: 12 }}
                            icon="calendar"
                        >
                            {format(new Date(change.change_date), 'dd/MM/yyyy')}
                        </Chip>
                    </View>
                    <View style={styles.actions}>
                        <IconButton
                            icon="delete"
                            size={20}
                            iconColor={theme.colors.error}
                            onPress={() => onDelete(change.id)}
                        />
                    </View>
                </View>

                {change.notes && (
                    <View style={styles.notesContainer}>
                        <Text variant="bodySmall" style={styles.notesLabel}>Notas:</Text>
                        <Text variant="bodySmall" style={styles.notes}>{change.notes}</Text>
                    </View>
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
    },
    headerLeft: {
        flex: 1,
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    tonerModel: {
        color: '#666',
        marginBottom: 8,
    },
    chip: {
        alignSelf: 'flex-start',
        height: 28,
    },
    actions: {
        marginLeft: 8,
    },
    notesContainer: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    notesLabel: {
        fontWeight: '600',
        marginBottom: 4,
    },
    notes: {
        color: '#666',
    },
});