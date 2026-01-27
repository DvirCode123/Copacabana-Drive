import { Stack } from 'expo-router'
import { ThemeProvider } from "../hooks/ThemeContext";
import { TopbarProvider } from "../hooks/useTopbar"; 

export default function Layout() {
    return (
        <ThemeProvider>
            <TopbarProvider>
                <Stack>
                    <Stack.Screen name="login" options={{ headerShown: false }} />
                    <Stack.Screen name="signup" options={{ headerShown: false }} />
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
            </TopbarProvider>
        </ThemeProvider>
    );
}