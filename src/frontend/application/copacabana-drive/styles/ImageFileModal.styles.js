import {StyleSheet} from "react-native";

export const getStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.72)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        position: 'absolute',
        right: 20,
        zIndex: 10,
    },
    closeButton: {
        padding: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
    },
    icon: {
        width: 24,
        height: 24,
    },
    imageWrapper: {
        width: '100%',
        height: '80%',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    footer: {
        position: 'absolute',
        width: '100%',
        alignItems: 'center',
    },
    fileName: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: {width: -1, height: 1},
        textShadowRadius: 10
    },
    errorText: {
        color: '#ff6b6b',
        fontSize: 16,
    }
});