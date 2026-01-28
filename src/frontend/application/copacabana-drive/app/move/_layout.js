import { Stack } from 'expo-router'

export default function MoveLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, presentation: 'modal' }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="[id]" />
        </Stack>
    )
}