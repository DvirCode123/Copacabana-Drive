import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  Modal,
} from "react-native";

import { styles } from "../styles/SharePopup.styles";


function SharedUserItem({ user, onUpdatePermission, onDeletePermission }) {
  const [menuVisible, setMenuVisible] = useState(false);

  const closeMenu = () => setMenuVisible(false);

  const handlePermissionChange = (permission) => {
    onUpdatePermission(user.userId, permission);
    closeMenu();
  };

  return (
    <View style={styles.row}>
      {/* info for user */}
      <View style={styles.userInfo}>
        <Image
          source={
            user.image
              ? { uri: user.image }
              : require("../../assets/default-avatar.png")
          }
          style={styles.avatar}/>

        <View style={styles.textContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.username} numberOfLines={1}>
            {user.userName}
          </Text>
        </View>
      </View>

      {/* permission button */}
      <Pressable
        style={({ pressed }) => [
          styles.permissionButton,
          pressed && styles.permissionButtonPressed,
        ]}
        onPress={() => setMenuVisible(true)}
      >
        <Text style={styles.permissionText}>
          {user.permission.charAt(0).toUpperCase() +
            user.permission.slice(1).toLowerCase()}
        </Text>
      </Pressable>

      {/* permission menu */}
      <Modal
        transparent
        animationType="fade"
        visible={menuVisible}
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.overlay} onPress={closeMenu}>
          <View style={styles.menu}>
            <Pressable
              style={styles.menuItem}
              onPress={() => handlePermissionChange("VIEWER")}
            >
              <Text style={styles.menuText}>Viewer</Text>
            </Pressable>

            <Pressable
              style={styles.menuItem}
              onPress={() => handlePermissionChange("EDITOR")}
            >
              <Text style={styles.menuText}>Editor</Text>
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              style={styles.menuItem}
              onPress={() => {
                onDeletePermission(user.userId);
                closeMenu();
              }}>
              <Text style={[styles.menuText, styles.danger]}>
                Remove access
              </Text>
            </Pressable>

            <Pressable
              style={styles.menuItem}
              onPress={() => handlePermissionChange("OWNER")}>
              <Text style={[styles.menuText, styles.primary]}>
                Transfer owner
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

export default SharedUserItem;
