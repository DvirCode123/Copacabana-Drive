import { StyleSheet } from "react-native";

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flexDirection: "row",
        gap: 8,
        paddingHorizontal: 16,
        justifyContent: 'space-between',
        paddingVertical: 10,
        backgroundColor: theme.accent,
    },
    leftGroup: {
        flexDirection: 'row',
        gap: 10,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.accent,
    },
    iconOnlyButton: {
        paddingHorizontal: 8,
    },
    activeButton: {
        backgroundColor: theme.primary + '15',
        borderColor: theme.primary,
    },
    icon: {
        width: 16,
        height: 16,
        resizeMode: 'contain'
    },
    buttonText: {
        fontSize: 14,
        fontWeight: "500",
        color: theme.title,
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    dropdown: {
        width: 250,
        backgroundColor: theme.accent,
        borderRadius: 12,
        padding: 12,
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    header: {
        fontSize: 12,
        color: theme.secondary,
        fontWeight: "bold",
        marginBottom: 8,
        marginTop: 4,
        paddingLeft: 8
    },
    dropdownItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    dropdownItemActive: {
        backgroundColor: theme.cardBg,
    },
    dropdownText: {
        fontSize: 15,
        color: theme.title,
    },
    activeText: {
        fontWeight: "bold",
        color: theme.primary,
    },
    divider: {
        height: 1,
        backgroundColor: theme.border,
        marginVertical: 8,
    },
});