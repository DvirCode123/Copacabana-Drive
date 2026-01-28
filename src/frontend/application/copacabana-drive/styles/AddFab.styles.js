import {Dimensions, StyleSheet} from "react-native";
import {FONT_SIZES} from "./Theme";
const { height, width } = Dimensions.get('window');

export const getStyles = (theme, insets) => StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 10 + (insets?.bottom || 0),
        right: 20,
        alignItems: 'center',
        zIndex: 1000,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    overlay: {
        position: 'absolute',
        bottom: -30,
        right: -20,
        width: 1000,
        height: 1000,
        backgroundColor: 'rgba(255,255,255,0.8)',
    },
    mainButton: {
        width: 56,
        height: 56,
        borderRadius: 20,
        backgroundColor: theme.cardBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainIcon: {
        width: 24,
        height: 24,
        tintColor: theme.title,
    },
    subButtonContainer: {
        position: 'absolute',
        bottom: 5,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    subButton: {
        width: 44,
        height: 44,
        borderRadius: 15,
        backgroundColor: theme.cardBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    subIcon: {
        width: 20,
        height: 20,
        tintColor: theme.title,
    },
    labelContainer: {
        position: 'absolute',
        right: 55,
        backgroundColor: theme.cardBg,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
    },
    labelText: {
        color: theme.title,
        fontSize: 12,
        fontWeight: FONT_SIZES.bold,
    }
});