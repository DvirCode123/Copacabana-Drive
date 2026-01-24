import { View, Text } from 'react-native';
import { useNavigation } from '../hooks/useNavigation';
import { useTheme } from "../hooks/ThemeContext";
import { useMemo } from "react";
import { getStyles } from "../styles/FileBrowser.styles";

export default function FileBrowser({ folderId }) {
  const {
      headerTitle,
      headerIcon,
      currentFolderId
  } = useNavigation(folderId);

  const { theme } = useTheme();
  const styles = useMemo(() => getStyles(theme), [theme]);

    return (
      <View style={styles.container}>
          <Text>{headerTitle}</Text>
      </View>
  )
}