import { useMemo } from 'react';
import {
    Modal,
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';
import { useTheme } from '../hooks/ThemeContext';
import { getStyles } from '../styles/ImageFileModal.styles';
import { getIcon } from '../utils/IconHelper';
import {useSafeAreaInsets} from "react-native-safe-area-context";

const ImageFileModal = ({ isVisible, file, onClose }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    if (!isVisible || !file) return null;

    let imageSource = null;
    if (file.content) {
        if (file.content.startsWith('data:')) {
            imageSource = { uri: file.content };
        } else {
            let mime = file.mimType || 'png';
            if (mime === 'jpg') mime = 'jpeg';
            if (mime === 'svg') mime = 'svg+xml';

            if (!mime.startsWith('image/')) {
                mime = `image/${mime}`;
            }
            imageSource = { uri: `data:${mime};base64,${file.content}` };
        }
    }

    return (
        <Modal
            visible={isVisible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
            statusBarTranslucent={true}
        >
            <View style={styles.container}>
                <View style={[styles.header, { top: insets.top + 10 }]}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Image
                            source={getIcon("close")}
                            style={[styles.icon, { tintColor: '#ffffff' }]}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.imageWrapper}>
                    {imageSource ? (
                        <Image
                            source={imageSource}
                            style={styles.image}
                            resizeMode="contain"
                        />
                    ) : (
                        <Text style={styles.errorText}>Image data not found</Text>
                    )}
                </View>

                <View style={[styles.footer, { bottom: insets.bottom + 20 }]}>
                    <Text style={styles.fileName}>{file.fileName}</Text>
                </View>

            </View>
        </Modal>
    )
}

export default ImageFileModal;