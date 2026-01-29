import { useEffect, useRef, useMemo } from "react";
import { Animated, Text, TouchableOpacity, StyleSheet, View, Image} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from '../hooks/ThemeContext'
import { getStyles } from "../styles/Toast.styles";
import { useToast } from "../hooks/ToastContext";
import { getIcon } from "../utils/IconHelper";

const Toast = () => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const { toastConfig, hideToast } = useToast();
    const insets = useSafeAreaInsets();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(-100)).current;

    useEffect(() => {
        if (toastConfig.visible) {
            Animated.parallel([
                Animated.timing(fadeAnim, {toValue: 1, duration: 300, useNativeDriver: true}),
                Animated.spring(slideAnim, { toValue: 0, friction: 6, tension: 40, useNativeDriver: true })
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(fadeAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
                Animated.timing(slideAnim, { toValue: 100, duration: 250, useNativeDriver: true })
            ]).start();
        }
    }, [toastConfig.visible]);

    if (!toastConfig.visible && fadeAnim._value === 0) return null;

    const getToastStyle = () => {
        switch (toastConfig.type) {
            case 'error':
                return {
                    borderColor: '#ff4444',
                    icon: 'x',
                    tint: '#ff4444',
                    title: 'Error'
                };
            case 'success':
            default:
                return {
                    borderColor: '#00C851',
                    icon: 'v',
                    tint: '#00C851',
                    title: 'Success'
                };
        }
    };


    const styleConfig = getToastStyle();

    return (
        <Animated.View
            pointerEvents="box-none"
            style={[styles.container,
                { bottom: insets.bottom + 20,
                    opacity: fadeAnim,
                    transform: [{translateY : slideAnim}]}
            ]}>

            <View style={[
                styles.card,
                {
                    borderLeftColor: styleConfig.borderColor,
                }
            ]}>
                <View style={styles.iconContainer}>
                    <Image
                        source={getIcon(styleConfig.icon)}
                        style={[styles.icon, { tintColor: styleConfig.tint }]}
                    />
                </View>

                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: theme.title }]}>
                        {toastConfig.type === 'error' ? 'Error' : 'Success'}
                    </Text>
                    <Text style={[styles.message, { color: theme.secondary }]}>
                        {toastConfig.message}
                    </Text>
                </View>

                <TouchableOpacity onPress={hideToast} style={styles.closeBtn}>
                    <Image
                        source={getIcon("close")}
                        style={[styles.closeIcon, { tintColor: theme.secondary }]}
                    />
                </TouchableOpacity>
            </View>

        </Animated.View>
    )
}

export default Toast;