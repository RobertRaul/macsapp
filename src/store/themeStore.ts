import { create } from 'zustand';
import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

type ThemeStore = {
    isDark: boolean;
    toggleTheme: () => void;
};

export const useThemeStore = create<ThemeStore>((set) => ({
    isDark: false,
    toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
}));

export const lightTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#6200ee',
        secondary: '#03dac6',
        background: '#f5f5f5',
        surface: '#ffffff',
        error: '#b00020',
    },
};

export const darkTheme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: '#bb86fc',
        secondary: '#03dac6',
        background: '#121212',
        surface: '#1e1e1e',
        error: '#cf6679',
    },
};