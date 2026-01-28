import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    pageWrapper: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    headerNav: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    backButton: {
        marginRight: 15,
    },
    backIcon: {
        fontSize: 26,
        color: '#007bff',
    },
    selectedItemBar: {
        padding: 15,
        backgroundColor: '#f9f9f9',
    },
    infoLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemIcon: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    itemName: {
        fontSize: 16,
    },
    foldersList: {
        flex: 1,
    },
    loadingText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#666',
        fontSize: 16,
    },
    emptyFoldersContainer: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyFoldersText: {
        color: '#6c757d',
        fontSize: 16,
        fontWeight: '500',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    confirmBtn: {
        backgroundColor: '#007bff',
        height: 54,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    disabledBtn: {
        backgroundColor: '#ccc',
    },container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#dee2e6',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    folderIcon: {
        width: 24,
        height: 24,
        marginRight: 12,
    },
    chevron: {
        fontSize: 18,
        color: '#adb5bd',
        fontWeight: '300',
        marginLeft: 10,
    },
});