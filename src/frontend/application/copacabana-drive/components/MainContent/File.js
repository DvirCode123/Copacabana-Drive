import React, {useMemo} from "react";
import ActionMenu from './ActionMenu'
import UserDisplay from "./UserDisplay";
import { formatDate } from "../../utils/DateUtils";
import services from '../../services/authService'
import {View, Text, TouchableOpacity, Image} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";
import {getIcon} from "../../utils/IconHelper";

function File({ file, onRename, onDelete, onEdit, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView }) {
    // Theme and Styles
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    // Check if file can be viewed inside the app
    const checkIsViewable = (type) => {
        if (!type) return false;
        const lowerType = type.toLowerCase();
        
        const supportedExtensions = ['txt', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
        if (supportedExtensions.includes(lowerType)) return true;

        if (lowerType.startsWith('image/')) return true;

        return false;
    };

    const isViewable = checkIsViewable(file.mimType);
    const disabled = !(isViewable && !isTrashView);

    const fileIcon = file.mimType?.includes('image') ? getIcon('file-generic') : getIcon('file-generic');

    const handleNameClick = () => {
        if (isViewable && !isTrashView) {
            onView(file);
        }
    };

    const userId = services.getUserId();


    return (
        <TouchableOpacity style={styles.fileRow} onPress={handleNameClick} disabled={disabled}>
            <View style={styles.fileIconContainer}>
                <Image
                    source={fileIcon}
                    style={[styles.fileIconSmall, { tintColor: theme.primary }]}
                />
            </View>

            <View style={styles.fileInfo}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={[styles.fileName, isTrashView && styles.textMuted]} numberOfLines={1}>
                        {file.fileName}
                    </Text>
                </View>

                <View style={styles.fileDetails}>
                    <Text style={styles.fileMetaText}>
                        {formatDate(file.lastUpdated)} •
                    </Text>
                    <View style={{marginLeft: 5, transform: [{scale: 0.75}]}}>
                        <UserDisplay userId={file.hostId} />
                    </View>
                </View>
            </View>

            <View style={styles.actionCell}>
                <ActionMenu
                    type="file"
                    mimType={file.mimType}
                    onRename={() => onRename(file)}
                    onDelete={() => onDelete(file.id)}
                    onEdit={() => onEdit(file)}
                    onStar={() => onStar(file)}
                    isStarred={file.starred.includes(userId)}
                    onShare={() => onShare(file.id)}
                    onDownload={() => onDownload(file)}
                    onRestore={() => onRestore(file.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove(file)}
                />
            </View>
        </TouchableOpacity>
    );
}

export default File;
