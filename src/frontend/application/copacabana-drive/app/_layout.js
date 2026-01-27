import { Stack } from 'expo-router'
import { ThemeProvider } from "../hooks/ThemeContext";

export default function Layout() {
    return (
        <ThemeProvider>
                <Stack>
                    <Stack.Screen name="login" options={{ headerShown: false }} />
                    <Stack.Screen name="signup" options={{ headerShown: false }} />
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
        </ThemeProvider>
    );
}