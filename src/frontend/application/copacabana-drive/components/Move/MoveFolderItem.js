import React from 'react';
import { TouchableOpacity, View, Text, Image } from "react-native";
import { styles } from './styles';
import blackFolder from '../../assets/blackFolder.png';

const MoveFolderItem = ({ folder, onNavigate, movingFileId, movingFileName, movingFileParentId }) => {
    console.log("entering in share: ", folder.id)
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onNavigate(folder.id, movingFileId, movingFileName, movingFileParentId)}
        >
            <View style={styles.leftSection}>
                <Image 
                    source={blackFolder}
                    style={styles.folderIcon}
                    resizeMode="contain" 
                />
                <Text style={styles.folderName} numberOfLines={1}>
                    {folder.fileName}
                </Text>
            </View>
            <Text style={styles.chevron}>〉</Text> 
        </TouchableOpacity>
    );
};

export default MoveFolderItem;