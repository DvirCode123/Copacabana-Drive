import { Stack, useRouter, useSegments } from 'expo-router';
import { ThemeProvider } from "../hooks/ThemeContext";
import { ToastProvider } from "../hooks/ToastContext";
import Toast from "../components/Toast";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../hooks/AuthContext";

const AppNavigator = () => {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const segments = useSegments();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(tabs)';

        if (isAuthenticated && !inAuthGroup) {
            const isModalPath = segments[0] === 'move' || segments[0] === 'share';
            if (!isModalPath) {
                router.replace('/(tabs)/home');
            }
        } else if (!isAuthenticated && inAuthGroup) {
            router.replace('/login');
        }
    }, [isAuthenticated, segments, isLoading]);

    if (isLoading) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000'}}>
                <ActivityIndicator size="large" color="#0d6efd" />
            </View>
        );
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="login"/>
            <Stack.Screen name="signup"/>
            <Stack.Screen name="(tabs)"/>

            <Stack.Screen
                name="move"
                options={{
                    presentation: 'modal',
                    animation: 'slide_from_bottom',
                    headerShown: false
                }}
            />
            <Stack.Screen
                name="share/index"
                options={{
                    presentation: 'modal',
                    animation: 'slide_from_bottom',
                    headerShown: false
                }}
            />
        </Stack>
    );
};

export default function Layout() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <ToastProvider>
                    <AppNavigator />
                    <Toast />
                </ToastProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}