import { StyleSheet, Dimensions, Platform, StatusBar } from "react-native";
import { SPACING, FONT_SIZES } from "./Theme";

const { width, height } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.75;

export const getStyles = (theme) => StyleSheet.create({
    overlayWrapper: {
        flex: 1,
        flexDirection: 'row',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sidebarContainer: {
        width: SIDEBAR_WIDTH,
        backgroundColor: theme.background,
        height: height + (StatusBar.currentHeight || 0),
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 50,
        paddingHorizontal: SPACING.md,
        shadowColor: "#000",
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 10,
    },

    header: {
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 10,
    },
    logo: {
        width: 150,
        height: 45,
    },
    divider: {
        height: 1,
        backgroundColor: theme.divider,
        marginVertical: 15,
        opacity: 0.5,
    },

    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        marginBottom: 4,
        borderRadius: 12,
        paddingRight: 15,
    },

    activeMenuItem: {
        backgroundColor: theme.cardBg,
    },
    iconContainer: {
        width: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
        marginLeft: 6,
    },
    activeIconContainer: {
        backgroundColor: 'transparent'
    },

    menuText: {
        fontSize: FONT_SIZES.standard,
        color: theme.title,
        fontWeight: '500',
    },
    activeMenuText: {
        fontWeight: 'bold',
    },

    themeBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 'auto',
        marginBottom: 40,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: theme.border,
        borderRadius: 12,
        marginHorizontal: 10,
    },
    themeText: {
        marginLeft: 10,
        fontWeight: '600',
        color: theme.title,
    },
    themeRow: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});