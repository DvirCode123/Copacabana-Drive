import { useTopbar } from "../hooks/useTopbar";
import {useContext, useMemo, useState} from "react";
import {
    TextInput,
    TouchableOpacity,
    View,
    Image,
    Text,
    LayoutAnimation,
    Platform,
    UIManager,
    Keyboard,
    Modal,
    TouchableWithoutFeedback
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import Sidebar from './Sidebar';
import {useTheme} from "../hooks/ThemeContext";
import {getStyles} from "../styles/Topbar.styles";

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

const Topbar = () => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const {
        userName,
        profilePicture,
        showLogout,
        handleSearchChange,
        searchTerm,
        onLogoutClick,
        onCloseLogout,
        confirmLogout
    } = useTopbar();

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    const onFocusSearch = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsSearchFocused(true);
    };

    const onCancelSearch = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsSearchFocused(false);
        Keyboard.dismiss();
        handleSearchChange('');
    };

    const toggleProfileMenu = () => setIsProfileMenuOpen(!isProfileMenuOpen);
    const closeProfileMenu = () => setIsProfileMenuOpen(false);

    const handleLogoutPress = () => {
        closeProfileMenu();
        setTimeout(() => {
            onLogoutClick();
        }, 100);
    };

    const router = useRouter();
    const pathname = usePathname();

    const isInsideFolder = pathname.includes('/home/') && !pathname.endsWith('/home');

    const handleLeftButtonPress = () => {
        if (isSearchFocused) {
            onCancelSearch();
        } else if (isInsideFolder) {
            if (router.canGoBack()) {
                router.back();
            } else {
                router.replace('/(tabs)/home');
            }
        } else {
            setIsSidebarOpen(!isSidebarOpen);
        }
    };

    const leftIconName = (isSearchFocused || isInsideFolder) ? "arrow-back" : "menu";

    return (
        <View style={styles.topbarWrapper}>
            <TouchableOpacity
                onPress={handleLeftButtonPress}
                style={styles.iconBtn}
            >
                <Ionicons
                    name={leftIconName}
                    size={28}
                    color={theme.title}
                />
            </TouchableOpacity>

            <View style={[styles.searchContainer, isSearchFocused && styles.searchContainerFocused]}>
                <View style={[styles.searchPill, isSearchFocused && styles.searchPillFocused]}>
                    <Ionicons name="search" size={18} color={theme.title} style={{marginRight: 8, opacity: 0.6}} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor={theme.title + '80'}
                        onChangeText={handleSearchChange}
                        value={searchTerm}
                        onFocus={onFocusSearch}
                    />

                    {isSearchFocused && searchTerm.length > 0 && (
                        <TouchableOpacity onPress={() => handleSearchChange('')}>
                            <Ionicons name="close-circle" size={18} color="gray" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {!isSearchFocused && (
                <View style={styles.userSection}>
                    <TouchableOpacity onPress={toggleProfileMenu} style={styles.profileContainer}>
                        <Image
                            source={{ uri: profilePicture }}
                            style={styles.profileImg}
                        />
                    </TouchableOpacity>
                </View>
            )}

            <Modal
                visible={isProfileMenuOpen}
                animationType="fade"
                transparent={true}
                statusBarTranslucent={true}
                onRequestClose={closeProfileMenu}
            >
                <TouchableWithoutFeedback onPress={closeProfileMenu}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.menuContainer}>
                            <View style={styles.userInfo}>
                                <Image
                                    source={{ uri: profilePicture }}
                                    style={styles.menuProfileImg}
                                />
                                <View>
                                    <Text style={styles.menuName}>{userName}</Text>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            <TouchableOpacity style={styles.menuItem} onPress={handleLogoutPress}>
                                <Ionicons name="log-out-outline" size={24} color={theme.secondary} />
                                <Text style={styles.menuItemText}>Logout</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

            <Modal
                visible={showLogout}
                animationType="fade"
                transparent={true}
                statusBarTranslucent={true}
                onRequestClose={onCloseLogout}
            >
                <View style={styles.centerModalOverlay}>
                    <View style={styles.centerModalContainer}>
                        <Text style={styles.centerModalTitle}>Confirm Logout</Text>
                        <Text style={styles.centerModalText}>Are you sure you want to log out?</Text>

                        <View style={styles.centerModalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={onCloseLogout}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.modalButton, styles.confirmButton]}
                                onPress={confirmLogout}
                            >
                                <Text style={styles.confirmButtonText}>Logout</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </View>
    )
}

export default Topbar;