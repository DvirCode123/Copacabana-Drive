import React from 'react';
import SharedUserItem from './ShareUserItem';
import { View, Text, ScrollView } from 'react-native';
import { styles } from './styles';

function SharedUserList({ users, onUpdatePermission, onDeletePermission}) {
    if (!users || users.length === 0) {
        <Text style={styles.listLabel}>Not shared with anyone yet.</Text>
    }

    return (
        <View style={styles.listWrapper}>
            <Text style={styles.listLabel}>People with access</Text>
            <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 10 }}>
                {users.map(user => (
                    <SharedUserItem 
                        key={user.id} 
                        user={user} 
                        onUpdatePermission={onUpdatePermission} 
                        onDeletePermission={onDeletePermission}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

export default SharedUserList;