import React, {useMemo, useState} from "react";
import {View, Text, Pressable, TouchableOpacity, Modal, Image} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";
import { getIcon } from "../../utils/IconHelper";
import {useSafeAreaInsets} from 'react-native-safe-area-context';

function ActionMenu({ type, mimType, onRename, onDelete, onEdit, onShare, onStar, isStarred, onDownload, onRestore, isTrashView, onMove }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const isEditableText = type === 'file' && mimType === 'txt';
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const insets = useSafeAreaInsets();

    return (
        <View>
            <TouchableOpacity onPress={() => setIsMenuVisible(true)} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Image
                    source={getIcon("three-dots")}
                    resizeMode="contain"
                    style={[styles.threeDotsIcon]}
                />
            </TouchableOpacity>

            <Modal visible={isMenuVisible} transparent={true} animationType="fade" statusBarTranslucent={true}>
            <Pressable style={{ ...styles.modalOverlay, marginBottom: insets.bottom }} onPress={() => {setIsMenuVisible(false)}}> 
                <View style={styles.menuContainer}>
                    {!isTrashView && (
                        <>
                            <MenuOption label="Rename" iconSource={getIcon("input-cursor")} onPress={onRename} styles={styles} close={() => setIsMenuVisible(false)} />
                            <MenuOption
                                label={!isStarred ? "Add to Starred" : "Remove Star"}
                                iconSource={!isStarred ? getIcon("star") : getIcon("star-fill")}
                                onPress={onStar}
                                styles={styles}
                                close={() => setIsMenuVisible(false)}
                            />
                            <MenuOption label="Share" iconSource={getIcon("person-fill-add")} onPress={onShare} styles={styles} close={() => setIsMenuVisible(false)} />
                            <MenuOption label="Move to..." iconSource={getIcon("folder-symlink")} onPress={onMove} styles={styles} close={() => setIsMenuVisible(false)} />
                        
                            {type === 'file' && (
                                <>
                                    <View style={styles.divider} />
                                    <MenuOption label="Download" iconSource={getIcon("download")} onPress={onDownload} styles={styles} close={() => setIsMenuVisible(false)} />

                                    {isEditableText && (
                                        <MenuOption label="Edit" iconSource={getIcon("pencil-fill")} onPress={onEdit} styles={styles} close={() => setIsMenuVisible(false)} />
                                    )}
                                </>
                            )}  
                            <View style={styles.divider} />
                        </>
                    )}

                    {isTrashView && (
                        <MenuOption label="Restore" iconSource={getIcon("arrow-counterclockwise")} onPress={onRestore} styles={styles} close={() => setIsMenuVisible(false)} />
                    )}

                    <MenuOption
                        label={isTrashView ? "Delete Forever" : "Move to Trash"}
                        iconSource={getIcon("trash-fill")}
                        color="red"
                        onPress={onDelete}
                        styles={styles}
                        close={() => setIsMenuVisible(false)}
                    />

                </View>
            </Pressable> 
        </Modal>
    </View>
            
    );
}

const MenuOption = ({ label, iconSource, iconName, onPress, styles, close, color }) => (
    <TouchableOpacity style={styles.menuItem} onPress={() => { close(); onPress(); }}>
        {iconSource ? (
            <Image
                source={iconSource}
                style={[styles.menuItemIcon, color && { tintColor: color }]}
            />
        ) : (
            <Image
                source={getIcon("folder-fill")}
                resizeMode="contain"
            />
        )}
        <Text style={[styles.menuItemText, color && {color: color}]}>{label}</Text>
    </TouchableOpacity>
);

export default ActionMenu;