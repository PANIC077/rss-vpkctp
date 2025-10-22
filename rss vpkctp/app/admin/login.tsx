import React, { useState, useEffect } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Alert
} from "react-native";
import { useRouter } from "expo-router";
import { Lock, User } from "lucide-react-native";
import Button from "@/components/Button";
import { useAuthStore } from "@/store/authStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function AdminLoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/admin");
    }
  }, [isAuthenticated]);

  const handleLogin = async () => {
    if (!username || !password) {
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(username, password);
      if (success) {
        router.replace("/admin");
      } else {
        Alert.alert("Помилка", "Невірні дані для входу");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Помилка", "Сталася неочікувана помилка");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Вхід для адміністраторів</Text>
        
        <View style={styles.form}>
          <View style={[styles.inputContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <User size={20} color={colors.accent} />
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Ім'я користувача"
              placeholderTextColor={colors.accent}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>
          
          <View style={[styles.inputContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Lock size={20} color={colors.accent} />
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Пароль"
              placeholderTextColor={colors.accent}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
          
          <Button
            title="Увійти"
            onPress={handleLogin}
            variant="primary"
            isLoading={isLoading}
            disabled={!username || !password}
            style={styles.loginButton}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 32,
    textAlign: "center",
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
  },
  input: {
    flex: 1,
    height: 50,
    marginLeft: 8,
  },
  loginButton: {
    marginTop: 8,
  },
});