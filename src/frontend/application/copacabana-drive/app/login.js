import { View, Text, TextInput, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
import { useRouter} from "expo-router";
import { styles } from "../styles/login.styles";
import AppButton from "../components/MainButton";

export default function Login() {
  const router = useRouter();

  return (
      <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}>

          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <View style={styles.innerContainer}>
                  <Image source={require('../assets/logo_color.png')} style={styles.logo} />
                  <Text style={styles.title}>Login</Text>

                  <TextInput placeholder="Email" style={styles.input}/>
                  <TextInput placeholder="Password" style={styles.input} secureTextEntry/>

                  <AppButton title="Login" onPress={() => console.log("loged in") }/>
              </View>
          </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
  );
}