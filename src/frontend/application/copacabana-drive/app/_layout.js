import { Stack } from 'expo-router'
import { ThemeProvider } from "../hooks/ThemeContext";
import {ToastProvider} from "../hooks/ToastContext";
import Toast from "../components/Toast";

export default function Layout() {
    return (
        <ThemeProvider>
            <ToastProvider>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="login"/>
                    <Stack.Screen name="signup"/>
                    <Stack.Screen name="(tabs)"/>
                </Stack>

                <Toast />
            </ToastProvider>
        </ThemeProvider>
    );
}