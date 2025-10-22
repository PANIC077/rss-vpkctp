import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import Button from "@/components/Button";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuthStore } from "@/store/authStore";

export default function SettingsScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { isAuthenticated, logout } = useAuthStore();

  const handleGoBack = () => {
    router.back();
  };



  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.backButton, { backgroundColor: colors.card }]}
          onPress={handleGoBack}
        >
          <ArrowLeft size={20} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Налаштування</Text>
        <View style={styles.placeholder} />
      </View>
      
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Персоналізація</Text>
        <LanguageToggle />
      </View>
      
      <View style={styles.section}>
        <ThemeToggle />
      </View>
      

      
      {isAuthenticated && (
        <View style={styles.section}>
          <Button
            title="Вийти з облікового запису"
            onPress={() => {
              logout();
              Alert.alert("Успіх", "Ви успішно вийшли з облікового запису");
              router.replace("/");
            }}
            variant="secondary"
          />
        </View>
      )}
      
      <Text style={[styles.versionText, { color: colors.accent }]}>
        Версія додатку: 1.0.0
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    width: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  versionText: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
});