import { StyleSheet, Dimensions } from "react-native";
import { SPACING, FONT_SIZES } from "./Theme";

const { width } = Dimensions.get('window');
const cardWidth = (width - (SPACING.md * 3)) / 2;

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.accent,
    },
    mainContent: {
        paddingBottom: 100,
        paddingHorizontal: SPACING.md,
    },
    divider: {
        height: 1,
        backgroundColor: theme.border,
        marginVertical: SPACING.sm,
        opacity: 0.6,
    },

    sectionTitle: {
        fontSize: FONT_SIZES.standard,
        fontWeight: '700',
        color: theme.title,
        marginTop: SPACING.lg,
        marginBottom: SPACING.lg,
        textTransform: 'uppercase',
        opacity: 0.7,
        letterSpacing: 1,
    },

    emptyStateContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 100,
    },
    emptyStateTitle: {
        fontSize: FONT_SIZES.large,
        fontWeight: 'bold',
        color: theme.title,
        marginTop: 20,
    },
    emptyStateText: {
        fontSize: FONT_SIZES.standard,
        color: theme.title,
        opacity: 0.6,
        marginTop: 8,
    },

    folderGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: SPACING.md,
    },
    folderItem: {
        width: cardWidth,
        marginBottom: SPACING.sm,
    },
    folderCard: {
        backgroundColor: theme.cardBg,
        borderRadius: 12,
        padding: SPACING.md,
        height: 110,
        justifyContent: 'space-between',
    },
    folderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    folderIcon: {
        width: 28,
        height: 28,
        tintColor: theme.secondary,
    },
    folderFooter: {
        marginTop: 10,
    },
    folderName: {
        fontSize: FONT_SIZES.standard,
        fontWeight: '600',
        color: theme.title,
    },
    folderInfo: {
        fontSize: 11,
        color: theme.title,
        opacity: 0.6,
        marginTop: 2,
    },

    fileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
    fileIconContainer: {
        width: 42,
        height: 42,
        borderRadius: 8,
        backgroundColor: theme.cardBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
        borderColor: theme.border,
    },
    fileIconSmall: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    fileInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    fileName: {
        fontSize: 15,
        fontWeight: '500',
        color: theme.title,
        marginBottom: 2,
    },
    fileDetails: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    fileMetaText: {
        fontSize: 12,
        color: theme.title,
        opacity: 0.6,
    },
    actionBtn: {
        padding: 8,
        width: 15,
        height:15
    },
    actionIcon: {
        width: 20,
        height: 20,
        tintColor: theme.title,
        opacity: 0.5,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'flex-end',
    },
    menuContainer: {
        backgroundColor: theme.accent,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingVertical: 20,
        paddingHorizontal: 10,
        elevation: 20,
        maxHeight: '60%',
    },
    menuHeader: {
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
        paddingBottom: 15,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.title,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 10,
    },
    menuItemIcon: {
        width: 18,
        height: 18,
        marginRight: 15,
        tintColor: theme.title,
        resizeMode: 'contain',
    },
    menuItemText: {
        fontSize: 16,
        color: theme.title,
        fontWeight: '500',
    },
    threeDotsIcon: {
        width: 20,
        height: 20,
        tintColor: theme.title,
    }
});