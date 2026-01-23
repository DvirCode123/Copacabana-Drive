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
import React, { useEffect, useRef, useState } from 'react';
import SidebarItem from './SidebarItem';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from "../styles/Theme";
import { styles } from "../styles/Sidebar.styles";

import { useSidebar } from "../hooks/useSidebar";
import { useNavigation } from "../hooks/useNavigation";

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
    // Get the logo color image source
    const logoColor = require('../assets/logo_color.png');

    // State for dark mode
    const [isDarkMode, setIsDarkMode] = useState(false);

    // State for showing the modal
    const [showModal, setShowModal] = useState(false);

    // Get the navigation context from the hook
    const { filterFiles, currentFolderId } = useNavigation();
    // Get the sidebar context from the hook
    const { handleNavigation, activeTab } = useSidebar(onClose);

    // Callback function for menu item press event
    const onMenuItemPress = (tabName) => {
        handleNavigation(tabName, filterFiles);
    };

    // Callback function for theme toggle event
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    // Check if the current active tab is recent or trash and set the active item to recent or trash respectively
    const currentActiveItem = ['recent', 'trash'].includes(currentFolderId) ? currentFolderId : 'home';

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
                        { transform: [{ translateX: slideAnim }] }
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
                        label="Home"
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
                            color={COLORS.title}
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