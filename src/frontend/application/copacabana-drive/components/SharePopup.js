import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import PopupWindow from "../PopupWindow/PopupWindow";
import SharedUserList from "./SharedUserList";
import { COLORS } from "../styles/Theme.js";
import { styles } from "../styles/SharePopup.styles";

function SharePopup({
  isOpen,
  file,
  sharedUsers,
  onShare,
  onUpdatePermission,
  onDeletePermission,
  onClose,
}) {
  const [email, setEmail] = useState("");

  const handleShareClick = () => {
    if (email.trim()) {
      onShare(email);
      setEmail("");
    }
  };

  return (
    <PopupWindow
      isOpen={isOpen}
      title={`Share "${file?.fileName ?? ""}"`}
      confirmText="Done"
      onCancel={onClose}
      onConfirm={onClose}>

      <View style={styles.inputGroup}>
        <TextInput
          style={styles.input}
          placeholder="Add people by email"
          placeholderTextColor={COLORS.border}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleShareClick}/>

        <TouchableOpacity style={styles.shareButton} onPress={handleShareClick}>
          <Text style={styles.shareButtonText}>Share</Text>
        </TouchableOpacity>
      </View>

      <SharedUserList
        users={sharedUsers}
        onUpdatePermission={onUpdatePermission}
        onDeletePermission={onDeletePermission}
        />
    </PopupWindow>
  );
}

export default SharePopup;
