import { Text, TouchableOpacity } from 'react-native';
import {useTheme} from "../hooks/ThemeContext";
import {useMemo} from "react";
import {getStyles} from "../styles/MainButton.styles";

/**
 * Main button component for signup and login
 * @param title - of the button
 * @param onPress - callback function
 * @returns {React.JSX.Element}
 */
export default function AppButton({ title, onPress }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}