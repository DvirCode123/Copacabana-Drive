import React from "react";
import {
  View,
  Text,
  ScrollView,
} from "react-native";

import SharedUserItem from "./SharedUserItem";
import { styles } from "../styles/SharePopup.styles";


function SharedUserList({ users, onUpdatePermission, onDeletePermission }) {
  if (!users || users.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Not shared with anyone yet.
        </Text>
      </View>
      );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>People with access</Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {users.map((user) => (
          <SharedUserItem
            key={user.id}
            user={user}
            onUpdatePermission={onUpdatePermission}
            onDeletePermission={onDeletePermission}
          />
        )
        )
        }
      </ScrollView></View>
  );
}

export default SharedUserList;
