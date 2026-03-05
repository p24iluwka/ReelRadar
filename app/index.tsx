import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Невірний формат email")
    .required("Email обовʼязковий"),
  password: yup
    .string()
    .min(6, "Пароль має бути мінімум 6 символів")
    .required("Пароль обовʼязковий"),
});

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log("Успішний вхід!", data);
    router.replace("/(tabs)");
  };

  return (
    <ImageBackground
      source={{
        uri: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      }}
      style={styles.background}
    >
      {}
      <View style={styles.overlay}>
        <Text style={styles.logo}>
          <Text style={styles.logoRed}>Reel</Text>Radar
        </Text>

        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Вхід</Text>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="Email"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.email && (
            <Text style={styles.errorText}>{errors.email.message}</Text>
          )}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="Пароль"
                placeholderTextColor="#6b7280"
                secureTextEntry={true}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password.message}</Text>
          )}

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.loginButtonText}>Увійти</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Забули пароль?</Text>
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Немає акаунта? </Text>
            <TouchableOpacity>
              <Text style={styles.registerLink}>Зареєструватися</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 15, 15, 0.75)",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 48,
    fontFamily: "e-Ukraine",
    marginBottom: 40,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  logoRed: {
    color: "#ef4444",
  },
  formContainer: {
    width: "85%",
    backgroundColor: "rgba(28, 28, 30, 0.85)",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.5)",
  },
  formTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontFamily: "e-Ukraine",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    backgroundColor: "rgba(44, 44, 46, 0.9)",
    color: "#ffffff",
    fontFamily: "e-Ukraine",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    fontSize: 16,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#ef4444",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 12,
    fontFamily: "e-Ukraine",
    marginBottom: 12,
    marginLeft: 4,
  },
  loginButton: {
    backgroundColor: "#ef4444",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  loginButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "e-Ukraine",
  },
  forgotPassword: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 14,
    fontFamily: "e-Ukraine",
    marginBottom: 24,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
    paddingTop: 16,
  },
  registerText: {
    color: "#6b7280",
    fontFamily: "e-Ukraine",
  },
  registerLink: {
    color: "#ef4444",
    fontFamily: "e-Ukraine",
  },
});
