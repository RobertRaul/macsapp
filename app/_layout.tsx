import {Stack} from 'expo-router';
import {PaperProvider, Portal} from 'react-native-paper';
import {useThemeStore, lightTheme, darkTheme} from "@/store/themeStore";
import {useEffect, useState} from "react";
import {initDatabase} from "@/database/schema";
import {ActivityIndicator, View} from "react-native";

const stackScreens = [
    {
        name: 'index',
        options: {
            Text: 'Dashboard',
            headerShown: true,
        }
    },
    {
        name: 'printers',
        options: {
            Text: 'Impresoras',
            headerShown: true,
        }
    },
    {
        name: 'toners',
        options: {
            Text: 'Toners',
            headerShown: true,
        }
    },
    {
        name: 'maintenance',
        options: {
            Text: 'Mantenimiento',
            headerShown: true,
        }
    },
    {
        name: 'assets',
        options: {
            Text: 'Activos',
            headerShown: true,
        }
    }
];

export default function RootLayout() {

    const isDark = useThemeStore((state) => state.isDark);
    const theme = isDark ? darkTheme : lightTheme;
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const setupDatabase = async () => {
            try {
                await initDatabase();
                setIsReady(true);
            } catch (error) {
                console.error('Error initializing database:', error);
            }
        };

        setupDatabase();
    }, []);

    if (!isReady) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <ActivityIndicator size="large" color={theme.colors.primary}/>
            </View>
        );
    }

    return (
        <PaperProvider theme={theme}>
            <Portal.Host>
                <Stack
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: '#2240ce',
                        },
                        headerTintColor: '#fff',
                    }}
                >
                    {stackScreens.map((screen) => (
                        <Stack.Screen
                            key={screen.name}
                            name={screen.name}
                            options={screen.options}
                        />
                    ))}
                </Stack>
            </Portal.Host>
        </PaperProvider>
    );
}