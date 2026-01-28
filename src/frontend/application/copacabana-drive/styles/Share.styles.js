import { StyleSheet } from 'react-native';

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.accent,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
    backBtn: {
        padding: 5,
    },
    icon: {
        width: 24,
        height: 24,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.title,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.title,
        marginBottom: 8,
    },
    inputGroup: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
    },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.accent,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 50,
        borderWidth: 1,
        borderColor: theme.border,
    },
    inputIcon: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: theme.title,
        height: '100%',
        textAlignVertical: 'center',
        paddingVertical: 0,
    },
    shareButton: {
        backgroundColor: theme.primary,
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledBtn: {
        backgroundColor: theme.border,
        opacity: 0.5,
    },
    shareButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15,
    },
    divider: {
        height: 1,
        backgroundColor: theme.border,
        marginVertical: 20,
        opacity: 0.5,
    },
    listWrapper: {
        flex: 1,
    },
    listLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: theme.secondary,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    scrollContainer: {
        flex: 1,
    },
});