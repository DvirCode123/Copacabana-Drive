import { View, Text, TextInput, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform, TouchableOpacity, ScrollView } from 'react-native';
import AppButton from "../components/MainButton";
import { Ionicons } from '@expo/vector-icons';
import { getStyles } from "../styles/auth.styles";
import { useSignUp } from "../hooks/useSignUp";
import ShakeWrapper from "../components/ShakeWrapper";
import { useRouter } from "expo-router";
import { useTheme } from '../hooks/ThemeContext';
import { useMemo } from "react";
const DEFAULT_IMAGE = Image.resolveAssetSource(require('../assets/user_default.jpg'))

/**
 * Signup page component
 * @returns {React.JSX.Element}
 * @constructor
 */
export default function Signup() {
  // router for pages navigation
  const router = useRouter();

  // get the context from the hook
  const {
      formData,
      loading,
      imageUri,
      errors,
      handleChange,
      handleSubmit,
      pickImage
  } = useSignUp();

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
                  <Text style={styles.title}>Create Account</Text>

                  <View style={styles.profileWrapper}>
                      <Image
                          style={styles.profilePic}
                          source={imageUri ? { uri: imageUri } : DEFAULT_IMAGE}
                      />
                      <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
                          <Ionicons name="camera" size={18} color="#FFFFFF" />
                      </TouchableOpacity>
                  </View>

                  <View style={styles.rowContainer}>
                      <ShakeWrapper error={errors.firstName || errors.lastName} style={styles.halfInputWrapper}>
                          <TextInput
                              placeholder="first name"
                              style={[styles.input, styles.input, errors.firstName && {borderColor: 'red', borderWidth: 1}]}
                              value={formData.firstName}
                              onChangeText={(text) => handleChange('firstName', text)}
                          />
                          {errors.firstName && <Text style={styles.errorText}>{errors.firstName}</Text>}
                      </ShakeWrapper>

                      <ShakeWrapper error={errors.lastName} style={styles.halfInputWrapper}>
                          <TextInput
                              placeholder="last name"
                              style={[styles.input, styles.input, errors.lastName && {borderColor: 'red', borderWidth: 1}]}
                              value={formData.lastName}
                              onChangeText={(text) => handleChange('lastName', text)}
                          />
                          {errors.lastName && <Text style={styles.errorText}>{errors.lastName}</Text>}
                      </ShakeWrapper>
                  </View>

                  <ShakeWrapper error={errors.email} style={styles.inputWrapper}>
                      <TextInput
                          placeholder="Email"
                          style={[styles.input, errors.email && {borderColor: 'red', borderWidth: 1}]}
                          keyboardType="email-address"
                          autoCapitalize="none"
                          value={formData.email}
                          onChangeText={(text) => handleChange('email', text)}
                      />
                      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                  </ShakeWrapper>

                  <ShakeWrapper error={errors.password} style={styles.inputWrapper}>
                      <TextInput
                          placeholder="Password"
                          style={[styles.input, errors.password && {borderColor: 'red', borderWidth: 1}]}
                          secureTextEntry
                          value={formData.password}
                          onChangeText={(text) => handleChange('password', text)}
                      />
                      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                  </ShakeWrapper>

                  <ShakeWrapper error={errors.confirmPassword} style={styles.inputWrapper}>
                      <TextInput
                          placeholder="Confirm Password"
                          style={[styles.input, errors.confirmPassword && {borderColor: 'red', borderWidth: 1}]}
                          secureTextEntry
                          value={formData.confirmPassword}
                          onChangeText={(text) => handleChange('confirmPassword', text)}
                      />
                      {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
                  </ShakeWrapper>

                  <AppButton
                      title={loading ? "Registering..." : "Signup"}
                      onPress={handleSubmit}
                      disabled={loading}
                  />

                  {errors.general && (
                      <View style={styles.generalErrorContainer}>
                          <Ionicons name="alert-circle" size={20} color="white" style={{marginRight: 8}} />
                          <Text style={styles.generalErrorText}>{errors.general}</Text>
                      </View>
                  )}

                  <TouchableOpacity onPress={() => router.back()} style={{marginTop: 20}}>
                      <Text style={styles.linkText}>Already have an account? Login</Text>
                  </TouchableOpacity>
              </View>
              </ScrollView>
          </TouchableWithoutFeedback>

      </KeyboardAvoidingView>
  );
}