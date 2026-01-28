import React, {useMemo} from 'react';
import SharedUserItem from './ShareUserItem';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/ThemeContext';

function SharedUserList({ users, onUpdatePermission, onDeletePermission}) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    if (!users || users.length === 0) {
        <Text style={styles.listLabel}>Not shared with anyone yet.</Text>
    }

    return (
        <View style={styles.listWrapper}>
            <Text style={styles.listLabel}>People with access</Text>

            <ScrollView
                style={styles.scrollContainer}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            >
                {(!users || users.length === 0) ? (
                    <Text style={styles.emptyText}>Not shared with anyone yet.</Text>
                ) : (
                    users.map(user => (
                        <SharedUserItem
                            key={user.id}
                            user={user}
                            onUpdatePermission={onUpdatePermission}
                            onDeletePermission={onDeletePermission}
                        />
                    ))
                )}
            </ScrollView>
        </View>
    );
}

const getStyles = (theme) => StyleSheet.create({
    listWrapper: {
        marginTop: 10,
        flex: 1,
    },
    listLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: theme.secondary,
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    scrollContainer: {
        flex: 1,
    },
    emptyText: {
        fontSize: 15,
        color: theme.secondary,
        fontStyle: 'italic',
        marginTop: 10,
    }
});

export default SharedUserList;