import { StyleSheet } from "react-native";
import {FONT_SIZES, SPACING } from "./Theme";

export const getStyles = (theme) => StyleSheet.create({
    // Containers
    container: {
        flex: 1,
        backgroundColor: theme.background,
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
        color: theme.title,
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
        borderColor: theme.inputSignUp
    },
    uploadButton: {
        position: 'absolute',
        bottom: 0,
        right: -5,
        backgroundColor: theme.primary,
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: theme.background,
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
        backgroundColor: theme.inputSignUp,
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
        color: theme.secondary,
        fontSize: FONT_SIZES.standard,
    }
});