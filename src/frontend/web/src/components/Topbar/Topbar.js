import React, { useContext, useState } from 'react';
import { View ,Text , TextInput , Image,    TouchableOpacity } from 'react-native';
import { TopbarContext } from '../../context/TopbarContext';
import PopupWindow from '../PopupWindow/PopupWindow';
import Sidebar from '../Sidebar/Sidebar';
import { COLORS, SPACING, FONT_SIZES } from '../../theme';
import styles from './Topbar.styles';

const Topbar = ({ onSearch }) => {
  const {
    userName,
    profilePic,
    showLogoutWindow,
    handleSearchChange,
    onLogoutClick,
    closeLogoutWindow,
    confirmLogout
  } = useContext(TopbarContext);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

  return (
    <View style={styles.topbarWrapper}>

      {/* left on the topbar */}
      <TouchableOpacity onPress={toggleSidebar} style={styles.hamburgerBtn}>
        <View style={styles.hamburgerLine}/>
        <View style={styles.hamburgerLine}/>
        <View style={styles.hamburgerLine}/>
      </TouchableOpacity>

        {/* middle on the topbar Search  */}
      <View style={styles.searchContainer}>
        <View style={styles.searchPill}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor={COLORS.title + '99'}
            onChangeText={handleSearchChange}
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
      </View>

      {/* right on the topbar: User Profile and logging out button */}
      <View style={styles.userSection}>
        <TouchableOpacity style={styles.profilePill}>
          <Text style={styles.userName}>{userName}</Text>
          <Image source={{ uri: profilePic }} style={styles.profileImg}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={onLogoutClick}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />

      {/* Popup of Confirm Logout  */}
      <PopupWindow
        isOpen={showLogoutWindow}
        title="Confirm Logout"
        confirmText="Logout"
        onCancel={closeLogoutWindow}
        onConfirm={confirmLogout}>
        <Text>Are you sure you want to log out?</Text>
      </PopupWindow>

    </View>
  );
};

export default Topbar;
