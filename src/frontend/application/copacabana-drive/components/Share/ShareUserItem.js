import React, {useMemo} from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import RoleModal from './RoleList';
import { useTheme } from '../../hooks/ThemeContext';

function SharedUserItem({ user, onUpdatePermission, onDeletePermission }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const initial = user.firstName ? user.firstName.charAt(0).toUpperCase() : (user.userName ? user.userName.charAt(0).toUpperCase() : '?');
    return (
        <View style={styles.container}>
            <View style={styles.avatarContainer}>
                {user.image ? (
                    <Image source={{uri: user.image}} style={styles.avatar} />
                ) : (
                    <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
                        <Text style={styles.avatarText}>{initial}</Text>
                    </View>
                )}
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.fullName} numberOfLines={1}>
                    {user.firstName} {user.lastName}
                </Text>
                <Text style={styles.userName} numberOfLines={1}>
                    {user.email || user.userName}
                </Text>
            </View>

            <RoleModal
                user={user}
                onUpdate={onUpdatePermission}
                onDelete={onDeletePermission}
            />
        </View>
    );
}

const getStyles = (theme) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.border + '40',
    },
    avatarContainer: {
        marginRight: 12,
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    fullName: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.title,
        marginBottom: 2,
    },
    userName: {
        fontSize: 13,
        color: theme.secondary,
    },
});

export default SharedUserItem;