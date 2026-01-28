import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';
import SharedUserList from './ShareUserList';
import { ShareFile } from '../../hooks/ShareFile';


function SharePage(fileId) {
    
    
    const actions = ShareFile(fileId)
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (fileId) {
            actions.openShare();
        }
    }, [fileId]);
    
    const handleShareClick = () => {
        if (email.trim()) {
            actions.handleShare(email);
            setEmail("");
        }
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <View style={styles.inputGroup}>
                <TextInput 
                    style={styles.input}
                    placeholder="Add people by email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TouchableOpacity style={styles.shareButton} onPress={handleShareClick}>
                    <Text style={styles.shareButtonText}>Share</Text>
                </TouchableOpacity>
            </View>
            <SharedUserList 
                users={actions.sharedUsers} 
                onUpdatePermission={actions.handleUpdatePermission}
                onDeletePermission={actions.handleDeletePermission} 
            />
        </View>
    );
}

export default SharePage    ;