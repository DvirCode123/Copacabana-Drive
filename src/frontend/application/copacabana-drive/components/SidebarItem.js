import {Image, Text, TouchableOpacity, View} from "react-native";
import {styles} from "../styles/Sidebar.styles";
import {getIcon} from "../utils/IconHelper";
import {COLORS} from "../styles/Theme";
import React from "react";

/**
 * Component for sidebar menu items
 * @param id
 * @param label of the menu item
 * @param iconName of the icon
 * @param isActive whether the item is active or not
 * @param onPress callback function for the item press event
 * @returns {JSX.Element}
 * @constructor
 */
const SidebarItem = ({ id, label, iconName, isActive, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.menuItem, isActive && styles.activeMenuItem]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.iconContainer}>
                <Image
                    source={getIcon(iconName)}
                    style={{ width: 20, height: 20, tintColor: COLORS.title }}
                    resizeMode="contain"
                />
            </View>
            <Text style={[styles.menuText, isActive && styles.activeMenuText]}>
                {label}
            </Text>
        </TouchableOpacity>
    )
}

export default SidebarItem;