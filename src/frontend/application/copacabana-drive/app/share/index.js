import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import SharePage from '../../components/Share/PageScreen';
import { useTheme } from '../../hooks/ThemeContext';

export default function ShareScreen() {
    const { fileId } = useLocalSearchParams();
    const { theme } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: theme.accent }}>
            <SharePage fileId={fileId} />
        </View>
    );
}