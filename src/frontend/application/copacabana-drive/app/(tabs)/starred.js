import FileBrowser from '../../components/FileBrowser';
import {View} from "react-native";

export default function Starred(){
	return (
        <View style={{flex : 1}}>
            <FileBrowser folderId={"starred"}/>
        </View>
    )
}