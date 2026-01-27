import React, { useState } from "react";
import {View, Text, Pressable, TouchableOpacity, Modal} from 'react-native'
import { styles } from './styles';

function ActionMenu({ type, mimType, onRename, onDelete, onEdit, onShare, onStar, isStarred, onDownload, onRestore, isTrashView, onMove }) {
    const isEditableText = type === 'file' && mimType === 'txt';
    const [isMenuVisible, setIsMenuVisible] = useState(false);

    return (
        <View>
        <TouchableOpacity onPress={() => setIsMenuVisible(!isMenuVisible)}>
            <Text> ... </Text>
        </TouchableOpacity>
        
        <Modal visible={isMenuVisible} transparent={true} animationType="fade">
            <Pressable style={styles.modalOverlay} onPress={() => {setIsMenuVisible(false)}}> 
                <View style={styles.menuContainer}>
                    {!isTrashView && (
                        <>
                            <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onRename();}}>
                                <Text style={styles.menuItemText}>Rename</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onStar();}}>
                                <Text style={styles.menuItemText}>{!isStarred? "Star" : "Unstar"}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onShare();}}>
                                <Text style={styles.menuItemText}>Share</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onMove();}}>
                                <Text style={styles.menuItemText}>Move to...</Text>
                            </TouchableOpacity>
                        
                            {type === 'file' && (
                                <>
                                    <View style={styles.divider} />
                                    <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onDownload();}}>
                                        <Text style={styles.menuItemText}>Download</Text>
                                    </TouchableOpacity>
                                    {isEditableText && (
                                        <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onEdit();}}>
                                            <Text style={styles.menuItemText}>Edit</Text>
                                        </TouchableOpacity>
                                    )}
                                </>
                            )}  
                            <View style={styles.divider} />
                        </>
                    )}

                    {isTrashView && (
                        <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onRestore();}}>
                            <Text style={styles.menuItemText}>Restore</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onDelete();}}>
                         <Text style={styles.menuItemText}> {isTrashView ? "Delete Forever" : "Move to Trash"}</Text>
                    </TouchableOpacity>

                </View>
            </Pressable> 
        </Modal>
    </View>
            
    );
}

export default ActionMenu;