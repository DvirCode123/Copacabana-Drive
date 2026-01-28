import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Pressable } from 'react-native';
import { styles } from './styles';

const RoleModal = ({user, onUpdate, onDelete }) => {
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    return (
        <View>
            <TouchableOpacity onPress={() => setIsMenuVisible(true)} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Text style={styles.permissionText}>
                    {user.permission.charAt(0).toUpperCase() + user.permission.slice(1).toLowerCase()}
                </Text>
            </TouchableOpacity>
            <Modal transparent visible={isMenuVisible} animationType="fade">
                <Pressable style={styles.modalOverlay} onPress={()=> {setIsMenuVisible(false)}}> 
                
                    <View style={styles.dropdownMenu}>
                        <TouchableOpacity style={styles.dropdownItem} onPress={() => {setIsMenuVisible(false); onUpdate(user.id, 'VIEWER')}}>
                            <Text style={styles.itemText}>Viewer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.dropdownItem} onPress={() => {setIsMenuVisible(false); onUpdate(user.id, 'EDITOR')}}>
                            <Text style={styles.itemText}>Editor</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity style={styles.dropdownItem} onPress={() => {setIsMenuVisible(false); onDelete(user.id, 'DELETE')}}>
                            <Text style={styles.textDanger}>Remove access</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.dropdownItem}  onUpdate={() => {setIsMenuVisible(false); onUpdate(user.id, 'OWNER')}}>
                            <Text style={styles.textPrimary}>Transfer owner</Text>
                        </TouchableOpacity>
                    </View>

                </Pressable>
            </Modal>
        </View>
    );
};

export default RoleModal;