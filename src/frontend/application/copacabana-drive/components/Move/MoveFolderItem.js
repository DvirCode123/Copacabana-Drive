import React, {useMemo} from 'react';
import { TouchableOpacity, View, Text, Image } from "react-native";
import { getIcon } from '../../utils/IconHelper';

import { useTheme } from '../../hooks/ThemeContext';
import { getStyles } from '../../styles/Move.styles';

const MoveFolderItem = ({ folder, onNavigate, movingFileId, movingFileName, movingFileParentId }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    return (
        <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => onNavigate(folder.id, movingFileId, movingFileName, movingFileParentId)}
        >
            <View style={styles.leftSection}>
                <Image
                    source={getIcon("folder-fill")}
                    style={styles.itemIcon}
                    resizeMode="contain"
                />
                <Text style={styles.itemName} numberOfLines={1}>
                    {folder.fileName}
                </Text>
            </View>
            <Image
                source={getIcon("arrow-back")}
                style={{width: 14, height: 14, tintColor: theme.primary, transform: [{rotate: '180deg'}]}}
            />
        </TouchableOpacity>
    );
};

export default MoveFolderItem;