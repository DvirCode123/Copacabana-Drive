import { StyleSheet, Platform } from "react-native";

export const getStyles = (theme) => StyleSheet.create({
    container: {
        position: 'absolute',
        top: 50,
        left: 20,
        right: 20,
        zIndex: 9999,
        alignItems: 'center',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderLeftWidth: 6,
        backgroundColor: theme.accent || '#fff',

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 8,
    },
    iconContainer: {
        marginRight: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        width: 26,
        height: 26,
        resizeMode: 'contain',
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontWeight: '700',
        fontSize: 15,
        marginBottom: 3,
        letterSpacing: 0.3,
    },
    message: {
        fontSize: 13,
        lineHeight: 18,
    },
    closeBtn: {
        padding: 8,
        marginLeft: 8,
        opacity: 0.6,
    },
    closeIcon: {
        width: 14,
        height: 14,
        resizeMode: 'contain',
    }
});