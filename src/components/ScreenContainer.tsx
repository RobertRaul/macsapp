import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { ReactNode } from 'react';

type ScreenContainerProps = {
    title?: string;
    children: ReactNode;
};

export default function ScreenContainer({ title, children }: ScreenContainerProps) {
    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {title && <Text style={styles.Text}>{title}</Text>}
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    Text: {
        marginBottom: 16,
    },
});