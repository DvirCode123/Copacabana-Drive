import {useEffect, useMemo, useState} from "react";
import { View, Modal, Text, TextInput, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import { useTheme } from '../hooks/ThemeContext'
import { getStyles } from "../styles/FileActionModal.styles";

const FileActionModal = ({isVisible, config, onClose}) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        if (isVisible && config.defaultValue) {
            setInputValue(config.defaultValue);
        } else {
            setInputValue('');
        }
    }, [isVisible, config.defaultValue]);

    const handleConfirm = () => {
        config.onConfirm(inputValue);
        onClose();
    }

    if (!isVisible) {
        return null;
    }

    const isInputMode = config.type === 'input';

    return (
        <Modal
            visible={isVisible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={[styles.container, { backgroundColor: theme.accent }]}>
                    <Text style={[styles.title, { color: theme.title }]}>{config.title}</Text>

                    {config.message ? (
                        <Text style={[styles.message, { color: theme.title }]}>{config.message}</Text>
                    ) : null}

                    {isInputMode && (
                        <TextInput
                            style={[styles.input, {
                                color: theme.title,
                                borderColor: theme.border,
                                backgroundColor: theme.input }]}
                            value={inputValue}
                            onChangeText={setInputValue}
                            placeholder={config.placeholder}
                            placeholderTextColor={theme.title + '80'}
                            autoFocus={true}
                            selectAll={true}
                        />
                    )}

                    <View style={styles.buttonRow}>
                        <TouchableOpacity
                            style={[styles.button, { backgroundColor: theme.accent, borderColor: theme.border, borderWidth: 1 }]}
                            onPress={onClose}
                        >
                            <Text style={[styles.buttonText, { color: theme.borderColor }]}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.button,
                                { backgroundColor: config.confirmColor || theme.primary }
                            ]}
                            onPress={handleConfirm}
                        >
                            <Text style={[styles.buttonText, { color: '#fff' }]}>
                                {config.confirmText}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    )
}

export default FileActionModal;