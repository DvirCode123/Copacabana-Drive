import { useState, useRef, useMemo } from "react";
import { View, TouchableOpacity, Image, StyleSheet, Animated, Pressable, Text } from "react-native";
import { getIcon } from "../../utils/IconHelper";
import { useTheme } from "../../hooks/ThemeContext";
import { getStyles } from "../../styles/AddFab.styles";
import {useSafeAreaInsets} from "react-native-safe-area-context";


const AddFab = ({ onCreateFolder, onCreateFile, onUpload }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const styles = useMemo(() => getStyles(theme, insets), [theme, insets]);

    const [isOpen, setIsOpen] = useState(false);
    const animation = useRef(new Animated.Value(0)).current;

    const toggleMenu = () => {
        const toValue = isOpen ? 0 : 1;

        Animated.spring(animation, {
            toValue,
            friction: 5,
            useNativeDriver: true,
        }).start();

        setIsOpen(!isOpen);
    };


    const getButtonStyle = (index) => {
        const translateY = animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -60 * index],
        });

        const opacity = animation.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 0, 1],
        });

        const scale = animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0.8, 1],
        });

        return {
            transform: [{ translateY }, { scale }],
            opacity,
        };
    }

    const rotation = animation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '45deg'],
    });


    return (
        <View style={styles.container}>
            {isOpen && (
                <Pressable onPress={toggleMenu} style={styles.overlay} />
            )}

            <Animated.View style={[styles.subButtonContainer, getButtonStyle(3)]}>
                <View style={styles.labelContainer}>
                    <Text style={styles.labelText}>Upload</Text>
                </View>
                <TouchableOpacity style={styles.subButton} onPress={() => { toggleMenu(); onUpload(); }}>
                    <Image source={getIcon('upload')} style={styles.subIcon} />
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={[styles.subButtonContainer, getButtonStyle(2)]}>
                <View style={styles.labelContainer}>
                    <Text style={styles.labelText}>New File</Text>
                </View>
                <TouchableOpacity style={styles.subButton} onPress={() => { toggleMenu(); onCreateFile(); }}>
                    <Image source={getIcon('file-add')} style={styles.subIcon} />
                </TouchableOpacity>
            </Animated.View>

            <Animated.View style={[styles.subButtonContainer, getButtonStyle(1)]}>
                <View style={styles.labelContainer}>
                    <Text style={styles.labelText}>New Folder</Text>
                </View>
                <TouchableOpacity style={styles.subButton} onPress={() => { toggleMenu(); onCreateFolder(); }}>
                    <Image source={getIcon('folder-add')} style={styles.subIcon} />
                </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity
                style={styles.mainButton}
                onPress={toggleMenu}
                activeOpacity={0.8}
            >
                <Animated.Image
                    source={getIcon('plus')}
                    style={[styles.mainIcon, { transform: [{ rotate: rotation }] }]}
                />
            </TouchableOpacity>
        </View>
    )
}

export default AddFab;