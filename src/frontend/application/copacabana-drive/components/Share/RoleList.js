import React, {useMemo, useState} from 'react';
import { View, Text, Modal, TouchableOpacity, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/ThemeContext';

const RoleModal = ({ user, onUpdate, onDelete }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const [isMenuVisible, setIsMenuVisible] = useState(false);

    const isOwner = user.permission === 'OWNER';

    return (
        <View>
            <TouchableOpacity
                onPress={() => !isOwner && setIsMenuVisible(true)}
                disabled={isOwner}
                style={styles.roleButton}
            >
                <Text style={[styles.roleText, isOwner && {color: theme.secondary}]}>
                    {user.permission.charAt(0).toUpperCase() + user.permission.slice(1).toLowerCase()}
                    {!isOwner && " ▾"}
                </Text>
            </TouchableOpacity>

            <Modal transparent visible={isMenuVisible} animationType="fade" onRequestClose={() => setIsMenuVisible(false)}>
                <Pressable style={styles.overlay} onPress={() => setIsMenuVisible(false)}>
                    <View style={styles.menu}>
                        <Text style={styles.menuTitle}>Permission for {user.firstName}</Text>

                        <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onUpdate(user.id, 'VIEWER') }}>
                            <Text style={styles.menuItemText}>Viewer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onUpdate(user.id, 'EDITOR') }}>
                            <Text style={styles.menuItemText}>Editor</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity style={styles.menuItem} onPress={() => { setIsMenuVisible(false); onDelete(user.id) }}>
                            <Text style={[styles.menuItemText, { color: '#ff4444' }]}>Remove Access</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

const getStyles = (theme) => StyleSheet.create({
    roleButton: {
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    roleText: {
        fontSize: 14,
        color: theme.secondary,
        fontWeight: '500',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    menu: {
        width: 250,
        backgroundColor: theme.accent || '#fff',
        borderRadius: 12,
        padding: 5,
        elevation: 5,
    },
    menuTitle: {
        fontSize: 12,
        color: theme.secondary,
        padding: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
    menuItem: {
        paddingVertical: 12,
        paddingHorizontal: 15,
    },
    menuItemText: {
        fontSize: 16,
        color: theme.title,
    },
    divider: {
        height: 1,
        backgroundColor: theme.border,
        marginVertical: 5,
    }
});

export default RoleModal;