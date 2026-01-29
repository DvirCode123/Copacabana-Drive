import {
    View,
    Text,
    Image,
    Modal,
    TouchableWithoutFeedback,
    Animated,
    Dimensions,
    TouchableOpacity
} from "react-native";
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import SidebarItem from './SidebarItem';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from "../hooks/ThemeContext";

import { useSidebar } from "../hooks/useSidebar";
import { useNavigation } from "../hooks/useNavigation";
import { getStyles } from "../styles/Sidebar.styles";

import { usePathname } from 'expo-router';

// Width for the sidebar in percentage of the screen width
const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.75;

/**
 * Sidebar component for the app
 * @param isOpen - whether the sidebar is open or not
 * @param onClose - callback function for closing the sidebar
 * @returns {JSX.Element}
 * @constructor
 */
const Sidebar = ({isOpen, onClose}) => {
    const { theme, isDarkMode, toggleTheme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const pathname = usePathname();

    // Get the logo color image source
    const logoColor = require('../assets/logo_color.png');

    // State for showing the modal
    const [showModal, setShowModal] = useState(false);

    // Get the navigation context from the hook
    const { filterFiles, currentFolderId } = useNavigation();
    // Get the sidebar context from the hook
    const { handleNavigation, activeTab } = useSidebar(onClose);
    const insets = useSafeAreaInsets();

    // Callback function for menu item press event
    const onMenuItemPress = (tabName) => {
        handleNavigation(tabName, filterFiles);
    };

    // Check if the current active tab is recent or trash and set the active item to recent or trash respectively
    let currentActiveItem = 'home';
    if (pathname.includes('recent')) {
        currentActiveItem = 'recent';
    } else if (pathname.includes('trash')) {
        currentActiveItem = 'trash';
    } else if (pathname.includes('starred')) {
        currentActiveItem = 'starred';
    } else if (pathname.includes('shared')) {
        currentActiveItem = 'shared';
    } else if (pathname.includes('home') || pathname === '/') {
        currentActiveItem = 'home';
    }

    // Animation for the sidebar
    const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

    /**
     * Make the sidebar slide in and out based on the isOpen state.
     */
    useEffect(() => {
        if (isOpen) {
            // Slide the sidebar in from the left
            setShowModal(true);
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: true,
            }).start();
        } else {
            // Slide the sidebar out to the left
            Animated.timing(slideAnim, {
                toValue: -SIDEBAR_WIDTH,
                duration: 150,
                useNativeDriver: true,
            }).start(() => {
                setShowModal(false);
            });
        }
    }, [isOpen]);

    return (
        <Modal
            visible={showModal}
            animationType="none"
            transparent={true}
            statusBarTranslucent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlayWrapper}>
                <TouchableWithoutFeedback onPress={onClose}>
                    <View style={styles.overlay} />
                </TouchableWithoutFeedback>

                <Animated.View
                    style={[
                        styles.sidebarContainer,
                        { transform: [{ translateX: slideAnim }],
                        paddingBottom: insets.bottom+10
                        }
                    ]}
                >
                    <View style={styles.header}>
                        <Image
                            source={logoColor}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    <View style={styles.divider} />

                    <SidebarItem
                        id="home"
                        label="My Files"
                        iconName="house-fill"
                        isActive={currentActiveItem === 'home'}
                        onPress={() => onMenuItemPress('home')}
                    />

                    <SidebarItem
                        id="recent"
                        label="Recent"
                        iconName="clock-history"
                        isActive={currentActiveItem === 'recent'}
                        onPress={() => onMenuItemPress('recent')}
                    />

                    <SidebarItem
                        id="trash"
                        label="Trash"
                        iconName="trash-fill"
                        isActive={currentActiveItem === 'trash'}
                        onPress={() => onMenuItemPress('trash')}
                    />

                    <View style={{flex: 1}} />

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.themeBtn} onPress={toggleTheme}>
                        <Ionicons
                            name={isDarkMode ? "sunny-outline" : "moon-outline"}
                            size={20}
                            color={theme.title}
                        />
                        <Text style={styles.themeText}>
                            {isDarkMode ? "Light Mode" : "Dark Mode"}
                        </Text>
                    </TouchableOpacity>

                </Animated.View>
            </View>
        </Modal>
    )
}

export default Sidebar;