import {
    View, Text, TextInput, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform,
    TouchableOpacity, ScrollView
} from 'react-native';
import { useRouter} from "expo-router";
import { getStyles } from "../styles/auth.styles";
import AppButton from "../components/MainButton";
import { Ionicons } from '@expo/vector-icons';
import { useSignIn } from "../hooks/useSignIn";
import ShakeWrapper from "../components/ShakeWrapper";
import { useTheme } from '../hooks/ThemeContext';
import { useMemo } from "react";

/**
 * Login page component
 * @returns {React.JSX.Element}
 * @constructor
 */
export default function Login() {
  // router for pages navigation
  const router = useRouter();

  // get the context from the hook
  const {
      formData,
      loading,
      handleChange,
      handleSubmit,
      errors
  } = useSignIn();

    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

  return (
      <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}>

          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
              <View style={styles.innerContainer}>
                  <Image source={require('../assets/logo_color.png')} style={styles.logo} />
                  <Text style={styles.title}>Log Into Existing Account</Text>

                  <ShakeWrapper error={errors.general} style={styles.inputWrapper}>
                      <TextInput placeholder="Email"
                                 style={styles.input}
                                 onChangeText={(text) => handleChange('email', text)}
                                 value={formData.email}
                                 keyboardType="email-address"
                                 autoCapitalize="none"/>
                      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                  </ShakeWrapper>

                  <ShakeWrapper error={errors.password} style={styles.inputWrapper}>
                      <TextInput placeholder="Password"
                                 style={styles.input}
                                 secureTextEntry
                                 onChangeText={(text) => handleChange('password', text)}
                                 value={formData.password}/>
                      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                  </ShakeWrapper>

                  <AppButton title="Login" onPress={handleSubmit} disabled={loading}/>
                  {errors.general && (
                      <View style={styles.generalErrorContainer}>
                          <Ionicons name="alert-circle" size={20} color="white" style={{marginRight: 8}} />
                          <Text style={styles.generalErrorText}>{errors.general}</Text>
                      </View>
                  )}
                  <TouchableOpacity onPress={() => router.push('/signup')} style={{marginTop: 20}}>
                      <Text style={styles.linkText}>Sign Up</Text>
                  </TouchableOpacity>
              </View>
              </ScrollView>
          </TouchableWithoutFeedback>

      </KeyboardAvoidingView>
  );
}