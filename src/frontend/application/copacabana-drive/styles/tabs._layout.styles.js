import { StyleSheet } from "react-native";
import { FONT_SIZES } from "./Theme";

export const getStyles = (theme) => StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: theme.background
    },
    tabBar: {
        backgroundColor: theme.background,
        borderTopColor: theme.border,
        borderTopWidth: 0,
        height: 70,
        paddingBottom: 10,
        paddingTop: 10,
        elevation: 0,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabLabel: {
        fontSize: FONT_SIZES.standard,
        fontWeight: FONT_SIZES.semiBold,
        marginBottom: 15
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
        height: 30,
        borderRadius: 15,
        marginBottom: 2,
    },
    activeIconContainer: {
        backgroundColor: theme.cardBg,
    }
})