import { View, Text } from 'react-native';
import { styles } from '../styles/FileBrowser.styles';
import { useNavigation } from '../hooks/useNavigation';

export default function FileBrowser({ folderId }) {
  const {
      headerTitle,
      headerIcon,
      currentFolderId
  } = useNavigation(folderId);

  return (
      <View style={styles.container}>
          <Text>{headerTitle}</Text>
      </View>
  )
}