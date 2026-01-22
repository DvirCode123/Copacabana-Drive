import { StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, SPACING } from "./Theme";

export const styles = StyleSheet.create({
    // Containers
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: SPACING.xl,
        justifyContent: 'center',
    },
    innerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
        width: '100%',
    },

    // Logo & Title
    logo: {
        width: 120,
        height: 120,
        marginBottom: 10,
        aspectRatio: 1,
        resizeMode: 'contain',
    },
    title: {
        fontSize: FONT_SIZES.xxLarge,
        fontWeight: FONT_SIZES.bold,
        color: COLORS.title,
        marginBottom: SPACING.xl,
        textAlign: 'center'
    },

    // Profile picture (for signup)
    profileWrapper: {
        position: 'relative',
        width: 70,
        height: 70,
        marginBottom: SPACING.xl
    },
    profilePic: {
        width: '100%',
        height: '100%',
        borderRadius: 45,
        borderWidth: 1,
        borderColor: COLORS.inputSignUp
    },
    uploadButton: {
        position: 'absolute',
        bottom: 0,
        right: -5,
        backgroundColor: COLORS.primary,
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: COLORS.background,
    },

    // Row for the first & last name inputs
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        marginBottom: SPACING.lg,
    },
    halfInputWrapper: {
        width: '48%',
    },

    // Input field
    input: {
        width: '100%',
        height: 50,
        backgroundColor: COLORS.inputSignUp,
        borderRadius: SPACING.md,
        paddingHorizontal: SPACING.lg,
        fontSize: FONT_SIZES.standard,
        textAlign: "left"
    },
    inputWrapper: {
        width: '90%',
        marginBottom: SPACING.lg,
    },

    // Error messages
    inputError: {
        borderWidth: 1,
        borderColor: '#ff4444',
    },
    errorText: {
        color: '#ff4444',
        fontSize: 12,
        marginTop: 4,
        marginLeft: 4,
    },
    generalErrorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ff4444',
        padding: 10,
        borderRadius: 8,
        width: '90%',
        marginBottom: SPACING.lg,
        justifyContent: 'center'
    },
    generalErrorText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
        textAlign: 'center'
    },

    // Links
    linkText: {
        color: COLORS.secondary,
        fontSize: FONT_SIZES.standard,
    }
});