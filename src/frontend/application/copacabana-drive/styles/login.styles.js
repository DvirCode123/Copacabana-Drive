import { StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, SPACING} from "./Theme";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    innerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
        width: '100%',
    },
    logo: {
        width: "50%",
        height: "auto",
        marginBottom: 30,
        aspectRatio: 1,
        resizeMode: 'contain',
    },
    title: {
        fontSize: FONT_SIZES.xxLarge,
        fontWeight: FONT_SIZES.bold,
        color: COLORS.title,
        marginBottom: SPACING.xl,
    },
    input: {
        width: "90%",
        height: FONT_SIZES.inputHeight,
        backgroundColor: COLORS.inputSignUp,
        borderRadius: SPACING.md,
        paddingHorizontal: SPACING.lg,
        fontSize: FONT_SIZES.standard,
        marginBottom: SPACING.lg,
        textAlign: "center",
    }
});