import { useMemo } from 'react';
import { View, ActivityIndicator, Modal } from "react-native";
import { useTheme } from '../hooks/ThemeContext';
import { getStyles } from "../styles/LoadingOverlay.styles";

const LoadingOverlay = ({ isVisible }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    if (!isVisible) return null;

    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={isVisible}
            statusBarTranslucent={true}
            onRequestClose={() => {}}
        >
            <View style={styles.overlay}>
                <ActivityIndicator size={60} color={theme.primary} />
            </View>
        </Modal>
    )
}

export default LoadingOverlay;