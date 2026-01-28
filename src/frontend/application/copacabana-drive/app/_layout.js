import { Stack } from 'expo-router'
import { ThemeProvider } from "../hooks/ThemeContext";

export default function Layout() {
    return (
        <ThemeProvider>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="login"/>
                    <Stack.Screen name="signup"/>
                    <Stack.Screen name="(tabs)"/>
                </Stack>
        </ThemeProvider>
    );
}