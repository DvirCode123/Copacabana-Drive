import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';

import PopupWindow from '../PopupWindow/PopupWindow';
import { SidebarContext } from '../../context/SidebarContext';
import styles from './Sidebar.styles';

import logoColor from '../../assets/logo/logo_color.png';
import logoWhite from '../../assets/logo/logo_white.png';

const Sidebar = ({
  isOpen,
  onClose,
  isDarkMode,
  toggleTheme,
  navigateFiles,
  addNewFile,
  addNewFolder,
  openAddText,
  currentPath,
}) => {
  const {
    isMenuOpen,
    toggleMenu,
    isFolderModalOpen,
    openFolderModal,
    closeFolderModal,
    newFolderName,
    setNewFolderName,
    handleCreateFolder,
    handleCreateFile,
    handleNavigation,
  } = SidebarContext(addNewFolder, addNewFile);

  const isActive = (path) => {
    if (path === 'home') return currentPath === '0' || !isNaN(currentPath);
    return currentPath === path;
  };

  return (
    <Modal visible={isOpen} transparent animationType="slide">
      <Pressable style={styles.overlay} onPress={onClose} />

      <View style={styles.sidebar}>
        {/* Brand Logo */}
        <View style={styles.brandContainer}>
          <Image
            source={isDarkMode ? logoWhite : logoColor}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* add button */}
        <View style={styles.newBtnWrapper}>
          <TouchableOpacity style={styles.newBtn} onPress={toggleMenu}>
            <Text style={styles.newBtnText}>＋ New</Text>
          </TouchableOpacity>

          {isMenuOpen && (
            <View style={styles.dropdown}>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={openFolderModal}
              >
                <Text style={styles.dropdownText}>📁 New Folder</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  toggleMenu();
                  openAddText();
                }}
              >
                <Text style={styles.dropdownText}>📄 New Text File</Text>
              </TouchableOpacity>

              <View style={styles.divider}/>

              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  addNewFile();
                  toggleMenu();
                }}
              >
                <Text style={styles.dropdownText}>⬆ Upload File</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* navigation */}
        <View style={styles.nav}>
          {[
            { key: 'home', label: '🏠 Home' },
            { key: 'recent', label: '⏱ Recent' },
            { key: 'starred', label: '⭐ Starred' },
            { key: 'trash', label: '🗑 Trash' },
            { key: 'shared', label: '👥 Shared with me' },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.navItem,
                isActive(item.key) && styles.navItemActive,
              ]}
              onPress={() => {
                handleNavigation(item.key, navigateFiles);
                onClose();
              }}>
              <Text
                style={[
                  styles.navText,
                  isActive(item.key) && styles.navTextActive,
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* light/dark mode switch */}
        <TouchableOpacity style={styles.themeBtn} onPress={toggleTheme}>
          <Text style={styles.themeText}>
            {isDarkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* popup for new folder */}
      <PopupWindow
        isOpen={isFolderModalOpen}
        title="New Folder"
        confirmText="Create"
        onCancel={closeFolderModal}
        onConfirm={handleCreateFolder}
      >
        <TextInput
          style={styles.input}
          placeholder="Untitled folder"
          value={newFolderName}
          onChangeText={setNewFolderName}
          autoFocus
        />
      </PopupWindow>
    </Modal>
  );
};

export default Sidebar;