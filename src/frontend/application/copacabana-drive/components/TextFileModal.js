import { useState, useEffect, useMemo } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    Image,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { useTheme } from '../hooks/ThemeContext';
import { getStyles } from '../styles/TextFileModal.styles';
import { getIcon } from '../utils/IconHelper';
import {useSafeAreaInsets} from "react-native-safe-area-context";

const TextFileModal = ({ isVisible, file, mode, onClose, onSave, onSwitchToEdit }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const insets = useSafeAreaInsets();

    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const [currentMode, setCurrentMode] = useState(mode);

    useEffect(() => {
        if (isVisible && file) {
            setContent(file.content || '');
            setCurrentMode(mode);
        }
    }, [isVisible, file, mode]);

    const handleSave = async () => {
        setIsSaving(true);
        await onSave(file.id, content);
        setIsSaving(false);
        onClose();
    };

    if (!isVisible || !file) return null;

    const isEdit = currentMode === 'edit';

    return (
        <Modal
            visible={isVisible}
            animationType="slide"
            presentationStyle="fullScreen"
            onRequestClose={onClose}
        >
            <View style={[styles.container, { backgroundColor: theme.accent, paddingTop: insets.top }]}>
                <View style={[styles.header, { borderBottomColor: theme.border }]}>
                    <TouchableOpacity onPress={onClose} style={styles.iconButton}>
                        <Image
                            source={getIcon("close")}
                            style={[styles.icon, { tintColor: theme.title }]}
                        />
                    </TouchableOpacity>

                    <View style={styles.titleContainer}>
                        <Text style={[styles.fileName, { color: theme.title }]} numberOfLines={1}>
                            {file.fileName}
                        </Text>
                        <Text style={[styles.subTitle, { color: theme.secondary }]}>
                            {isEdit ? 'Editing...' : 'Read Only'}
                        </Text>
                    </View>

                    {isEdit ? (
                        <TouchableOpacity
                            onPress={handleSave}
                            disabled={isSaving}
                            style={[styles.saveButton, { backgroundColor: theme.primary }]}
                        >
                            {isSaving ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={styles.saveButtonText}>Save</Text>
                            )}
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity onPress={onSwitchToEdit} style={styles.iconButton}>
                            <Image
                                source={getIcon("pencil-fill")}
                                style={[styles.icon, { tintColor: theme.primary }]}
                            />
                        </TouchableOpacity>
                    )}
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <TextInput
                        style={[
                            styles.editor,
                            {
                                color: theme.title,
                                backgroundColor: isEdit ? theme.input : theme.background
                            }
                        ]}
                        multiline
                        value={content}
                        onChangeText={setContent}
                        editable={isEdit}
                        autoFocus={false}
                        textAlignVertical="top"
                        placeholder="Start typing..."
                        placeholderTextColor={theme.secondary}
                    />
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}

export default TextFileModal;