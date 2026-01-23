import FileBrowser from '../../components/FileBrowser';
import {View} from "react-native";

export default function Shared(){
    return (
        <View style={{flex : 1}}>
            <FileBrowser folderId={"shared"}/>
        </View>
    )
}