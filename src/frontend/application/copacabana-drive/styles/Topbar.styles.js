import { StyleSheet, Platform, StatusBar } from 'react-native';
import { SPACING, FONT_SIZES } from './Theme';

export const getStyles = (theme) => StyleSheet.create({
    topbarWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: theme.background,
        paddingHorizontal: SPACING.md,
        height: 90,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },

    iconBtn: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    searchContainer: {
        flex: 1,
        marginHorizontal: SPACING.sm,
    },
    searchContainerFocused: {
        marginRight: 0,
    },
    searchPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.accent,
        borderRadius: 50,
        paddingHorizontal: 12,
        height: 40,
        borderWidth: 1,
        borderColor: theme.input,
    },
    searchPillFocused: {
        borderColor: theme.primary,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: FONT_SIZES.standard,
        color: theme.title,
        paddingVertical: 0,
        height: '100%',
    },


    userSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    profileContainer: {
        width: 36,
        height: 36,
        borderRadius: 50,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImg: {
        width: '100%',
        height: '100%',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'flex-start',
        alignItems: 'flex-end',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 60 : 70,
        paddingRight: 10,
    },
    menuContainer: {
        width: 230,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 15,
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    menuProfileImg: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
    },
    menuName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: theme.title,
    },
    menuEmail: {
        fontSize: 12,
        color: 'gray',
    },
    divider: {
        height: 1,
        backgroundColor: theme.border,
        marginVertical: 10,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 8,
    },
    menuItemText: {
        marginLeft: 12,
        fontSize: 16,
        color: theme.title,
    },

    centerModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerModalContainer: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        elevation: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        alignItems: 'center'
    },
    centerModalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.title,
        marginBottom: 10,
    },
    centerModalText: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 25,
        textAlign: 'center'
    },
    centerModalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
    },
    confirmButton: {
        backgroundColor: theme.primary,
    },
    cancelButtonText: {
        color: '#333',
        fontWeight: '600'
    },
    confirmButtonText: {
        color: 'white',
        fontWeight: '600'
    }
});