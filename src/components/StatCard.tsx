import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

type StatCardProps = {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: string;
    color?: string;
};

export default function StatCard({ title, value, subtitle, icon, color }: StatCardProps) {
    const theme = useTheme();
    const cardColor = color || theme.colors.primary;

    return (
        <Card style={styles.card}>
            <Card.Content>
                <View style={styles.content}>
                    <View style={styles.textContainer}>
                        <Text variant="labelMedium" style={styles.title}>
                            {title}
                        </Text>
                        <Text variant="headlineMedium" style={[styles.value, { color: cardColor }]}>
                            {value}
                        </Text>
                        {subtitle && (
                            <Text variant="bodySmall" style={styles.subtitle}>
                                {subtitle}
                            </Text>
                        )}
                    </View>
                </View>
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 4,
        minWidth: 150,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textContainer: {
        flex: 1,
    },
    title: {
        color: '#666',
        marginBottom: 4,
    },
    value: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        color: '#999',
    },
});