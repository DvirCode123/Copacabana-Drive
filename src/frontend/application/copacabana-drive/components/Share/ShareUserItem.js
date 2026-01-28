import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import RoleModal from './RoleList';
import user_default from '../../assets/user_default.jpg'

function SharedUserItem({ user, onUpdatePermission, onDeletePermission }) {

    return (
        <View style={styles.userRow}>
            <View style={styles.userInfoContainer}>
                <Image
                    source={{uri: user.image}}
                    style={styles.avatar}
                />
                <View style={styles.textContainer}>
                    <Text style={styles.fullName} numberOfLines={1}>
                        {user.firstName} {user.lastName}
                    </Text>
                    <Text style={styles.userName} numberOfLines={1}>
                        {user.userName}
                    </Text>
                </View>
            </View>
            <RoleModal user={user} onUpdate={onUpdatePermission} onDelete={onDeletePermission}/>
        </View>
    );
}

export default SharedUserItem;