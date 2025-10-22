import React, { useEffect } from "react";
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Calendar, Newspaper, Users, BookOpen, LogOut, Settings, Briefcase } from "lucide-react-native";
import Button from "@/components/Button";
import { useAuthStore } from "@/store/authStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function AdminScreen() {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [isAuthenticated]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.replace("/admin/login");
  };

  const navigateToSettings = () => {
    router.push("/settings");
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>{t('adminPanel')}</Text>
          <Text style={[styles.subtitle, { color: colors.accent }]}>
            {t('welcome')}, {user.name}
          </Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.card }]}
            onPress={navigateToSettings}
          >
            <Settings size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.card }]}
            onPress={handleLogout}
          >
            <LogOut size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={() => router.push("/admin/events")}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
            <Calendar size={24} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{t('manageEvents')}</Text>
            <Text style={[styles.menuDescription, { color: colors.accent }]}>
              {t('add')}, {t('edit')}, {t('delete')} {t('events').toLowerCase()}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={() => router.push("/admin/news")}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
            <Newspaper size={24} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{t('manageNews')}</Text>
            <Text style={[styles.menuDescription, { color: colors.accent }]}>
              {t('add')}, {t('edit')}, {t('delete')} {t('news').toLowerCase()}
            </Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={() => router.push("/admin/projects")}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
            <Briefcase size={24} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{t('manageProjects')}</Text>
            <Text style={[styles.menuDescription, { color: colors.accent }]}>
              {t('add')}, {t('edit')}, {t('delete')} {t('projects').toLowerCase()}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={() => router.push("/admin/members")}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
            <Users size={24} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{t('manageMembers')}</Text>
            <Text style={[styles.menuDescription, { color: colors.accent }]}>
              {t('add')}, {t('edit')}, {t('delete')} {t('council').toLowerCase()}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={() => router.push("/admin/resources")}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
            <BookOpen size={24} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>{t('manageResources')}</Text>
            <Text style={[styles.menuDescription, { color: colors.accent }]}>
              {t('add')}, {t('edit')}, {t('delete')} {t('resources').toLowerCase()}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <Button
        title={t('logout')}
        onPress={handleLogout}
        variant="secondary"
        style={styles.logoutButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  headerButtons: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  menuContainer: {
    padding: 16,
    gap: 16,
  },
  menuItem: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 14,
  },
  logoutButton: {
    margin: 16,
  },
});