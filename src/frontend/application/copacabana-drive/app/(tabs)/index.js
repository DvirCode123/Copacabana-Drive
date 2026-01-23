import { View, Text, Image } from 'react-native'
import FileBrowser from '../../components/FileBrowser';

export default function homepage() {
    return (
        <View style={{flex : 1}}>
            <FileBrowser/>
        </View>
    )
}