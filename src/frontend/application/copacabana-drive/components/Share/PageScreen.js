import React, {useState, useEffect, useMemo} from 'react';
import { View, TextInput, TouchableOpacity, Text, Image } from 'react-native';
import SharedUserList from './ShareUserList';
import { ShareFile } from '../../hooks/ShareFile';
import { getStyles } from '../../styles/Share.styles';
import { useTheme } from '../../hooks/ThemeContext';
import LoadingOverlay from "../LoadingOverlay";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import { getIcon } from "../../utils/IconHelper";
import { useRouter } from 'expo-router';

function SharePage(fileId) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const insets = useSafeAreaInsets();
    const actions = ShareFile(fileId)
    const router = useRouter();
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
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <LoadingOverlay isVisible={actions.loading} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Image source={getIcon("arrow-back")} style={[styles.icon, { tintColor: theme.title }]} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manage Access</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.content}>
                <View style={styles.inputLabelContainer}>
                    <Text style={styles.label}>Add people</Text>
                </View>

                <View style={styles.inputGroup}>
                    <View style={styles.inputWrapper}>
                        <Image source={getIcon("person-fill-add")} style={[styles.inputIcon, {tintColor: theme.secondary}]} />
                        <TextInput
                            style={styles.input}
                            placeholder="Enter email or username"
                            placeholderTextColor={theme.secondary}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                        />
                    </View>
                    <TouchableOpacity
                        style={[styles.shareButton, !email.trim() && styles.disabledBtn]}
                        onPress={handleShareClick}
                        disabled={!email.trim()}
                    >
                        <Text style={styles.shareButtonText}>Share</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />
                <SharedUserList
                    users={actions.sharedUsers}
                    onUpdatePermission={actions.handleUpdatePermission}
                    onDeletePermission={actions.handleDeletePermission}
                />
            </View>
        </View>
    );
}

export default SharePage;