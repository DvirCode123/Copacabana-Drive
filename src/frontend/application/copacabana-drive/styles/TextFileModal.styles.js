import {Platform, StyleSheet} from "react-native";

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 12,
        paddingTop: 8,
        borderBottomWidth: 1,
    },
    iconButton: {
        padding: 8,
    },
    icon: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    titleContainer: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 10,
    },
    fileName: {
        fontSize: 16,
        fontWeight: '600',
    },
    subTitle: {
        fontSize: 12,
    },
    saveButton: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 10,
    },
    saveButtonText: {
        color: theme.accent,
        fontWeight: '600',
        fontSize: 14,
    },
    editor: {
        flex: 1,
        padding: 20,
        fontSize: 16,
        lineHeight: 24,
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
        textAlignVertical : 'top'
    },
    fileNameInput: {
        fontSize: 16,
        fontWeight: '600',
        minWidth: 100,
        textAlign: 'center',
        paddingVertical: 4,
    },
})