import { StyleSheet, Platform } from 'react-native';

export const getStyles = (theme) => StyleSheet.create({
    pageWrapper: {
        flex: 1,
        backgroundColor: theme.accent,
    },
    headerNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
    backButton: {
        marginRight: 15,
        padding: 5,
    },
    backIcon: {
        fontSize: 24,
        color: theme.primary,
        fontWeight: 'bold',
    },
    headerTitleContainer: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.title,
    },
    headerSubtitle: {
        fontSize: 13,
        color: theme.secondary,
    },

    foldersList: {
        flex: 1,
        backgroundColor: theme.background,
    },
    loadingText: {
        textAlign: 'center',
        marginTop: 40,
        color: theme.secondary,
    },
    emptyFoldersContainer: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.6
    },
    emptyFoldersText: {
        color: theme.secondary,
        fontSize: 16,
        marginTop: 10,
    },

    footer: {
        padding: 20,
        paddingBottom: Platform.OS === 'ios' ? 40 : 20,
        backgroundColor: theme.background,
        borderTopWidth: 1,
        borderTopColor: theme.border,
    },
    destinationInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        justifyContent: 'center',
    },
    destinationLabel: {
        fontSize: 14,
        color: theme.secondary,
        marginRight: 5,
    },
    destinationName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.title,
    },
    confirmBtn: {
        backgroundColor: theme.primary,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    disabledBtn: {
        backgroundColor: theme.border,
    },
    confirmBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },

    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: theme.border + '40',
    },
    itemIcon: {
        width: 28,
        height: 28,
        marginRight: 15,
        tintColor: theme.primary,
    },
    itemName: {
        flex: 1,
        fontSize: 16,
        color: theme.title,
    },
});