import { View, Text, TextInput, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform } from 'react-native';
import { useRouter} from "expo-router";
import { styles } from "../styles/login.styles";
import AppButton from "../components/MainButton";
import { useSignIn } from "../hooks/useSignIn";

export default function Login() {
  const router = useRouter();

  const {
      formData,
      loading,
      handleChange,
      handleSubmit,
      errors
  } = useSignIn();

  return (
      <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}>

          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <View style={styles.innerContainer}>
                  <Image source={require('../assets/logo_color.png')} style={styles.logo} />
                  <Text style={styles.title}>Login</Text>

                  <TextInput placeholder="Email" style={styles.input} onChangeText={(text) => handleChange('email', text)} value={formData.email} keyboardType="email-address" autoCapitalize="none"/>
                  <TextInput placeholder="Password" style={styles.input} secureTextEntry onChangeText={(text) => handleChange('password', text)} value={formData.password}/>

                  <AppButton title="Login" onPress={handleSubmit} disabled={loading}/>
              </View>
          </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
  );
}