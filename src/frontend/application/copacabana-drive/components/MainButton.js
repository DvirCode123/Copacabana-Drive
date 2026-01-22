import { Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/MainButton.styles';

/**
 * Main button component for signup and login
 * @param title - of the button
 * @param onPress - callback function
 * @returns {React.JSX.Element}
 */
export default function AppButton({ title, onPress }) {
    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}