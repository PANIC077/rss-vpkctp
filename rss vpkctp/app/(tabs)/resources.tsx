import React from "react";
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { 
  Calendar, 
  Map, 
  Users, 
  Heart, 
  Briefcase, 
  Book, 
  Activity, 
  DollarSign,
  ChevronRight
} from "lucide-react-native";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function ResourcesScreen() {
  const router = useRouter();
  const { resources } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  const getIcon = (iconName: string) => {
    const iconProps = { size: 24, color: colors.primary };
    
    switch (iconName) {
      case "calendar":
        return <Calendar {...iconProps} />;
      case "map":
        return <Map {...iconProps} />;
      case "users":
        return <Users {...iconProps} />;
      case "heart":
        return <Heart {...iconProps} />;
      case "briefcase":
        return <Briefcase {...iconProps} />;
      case "book":
        return <Book {...iconProps} />;
      case "activity":
        return <Activity {...iconProps} />;
      case "dollar-sign":
        return <DollarSign {...iconProps} />;
      default:
        return <Book {...iconProps} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={resources}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.resourceCard, { backgroundColor: colors.card }]}
            onPress={() => {
              // In a real app, this would navigate to the specific resource
              console.log(`Navigating to: ${item.link}`);
            }}
          >
            <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}10` }]}>
              {getIcon(item.icon)}
            </View>
            <View style={styles.resourceInfo}>
              <Text style={[styles.resourceTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.resourceDescription, { color: colors.accent }]} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
            <ChevronRight size={20} color={colors.accent} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>{t('resourcesTitle')}</Text>
            <Text style={[styles.subtitle, { color: colors.accent }]}>
              {t('resourcesSubtitle')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає ресурсів для відображення
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 8,
  },
  resourceCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  resourceDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});