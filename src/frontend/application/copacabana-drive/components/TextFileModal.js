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

const TextFileModal = ({ isVisible, file, mode, onClose, onSave, onCreate, onSwitchToEdit }) => {    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const insets = useSafeAreaInsets();

    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [fileName, setFileName] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const isCreateMode = mode === 'create';

    useEffect(() => {
        if (isVisible) {
            if (isCreateMode) {
                setContent('');
                setFileName('');
                setIsEditing(true);
            } else if (file) {
                setContent(file.content || '');
                setFileName(file.fileName || '');
                setIsEditing(mode === 'edit');
            }
        }
    }, [isVisible, file, mode]);

    const handleSaveOrCreate = async () => {
        if (isCreateMode && !fileName.trim()) {
            console.log("Error", "File name is required");
            return;
        }

        setIsSaving(true);
        try {
            if (isCreateMode) {
                let finalName = fileName.trim();
                if (!finalName.toLowerCase().endsWith('.txt')) {
                    finalName += '.txt';
                }
                await onCreate(finalName, content);
            } else {
                await onSave(file.id, content);
            }

            onClose();
        } finally {
            setIsSaving(false);
        }
    };

    if (!isVisible) return null;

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
                    {isCreateMode ? (
                        <View style={{flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.primary}}>
                            <TextInput
                                style={[styles.fileNameInput, { color: theme.title }]}
                                value={fileName}
                                onChangeText={setFileName}
                                placeholder="Enter filename"
                                placeholderTextColor={theme.secondary}
                                autoFocus={true}
                            />
                            <Text style={{color: theme.secondary, fontSize: 16}}>.txt</Text>
                        </View>
                    ) : (
                        <>
                            <Text style={[styles.fileName, { color: theme.title }]} numberOfLines={1}>
                                {fileName}
                            </Text>
                            <Text style={[styles.subTitle, { color: theme.secondary }]}>
                                {isEditing ? 'Editing...' : 'Read Only'}
                            </Text>
                        </>
                    )}
                    </View>

                    {isEditing ? (
                        <TouchableOpacity
                            onPress={handleSaveOrCreate}
                            disabled={isSaving}
                            style={[styles.saveButton, { backgroundColor: theme.primary }]}
                        >
                            {isSaving ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={styles.saveButtonText}>
                                    {isCreateMode ? "Create" : "Save"}
                                </Text>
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
                                backgroundColor: isEditing ? theme.input : theme.background
                            }
                        ]}
                        multiline
                        value={content}
                        onChangeText={setContent}
                        editable={isEditing}
                        autoFocus={false}
                        textAlignVertical="top"
                        placeholder={isCreateMode ? "Type content here..." : ""}
                        placeholderTextColor={theme.secondary}
                    />
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}

export default TextFileModal;