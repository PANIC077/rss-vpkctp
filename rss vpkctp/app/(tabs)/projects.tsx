import React from "react";
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react-native";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProjectsScreen() {
  const router = useRouter();
  const { projects } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  const handleProjectPress = (id: string) => {
    router.push(`/projects/${id}`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} color={colors.success} />;
      case 'in-progress':
        return <Clock size={16} color={colors.primary} />;
      case 'planned':
        return <AlertCircle size={16} color={colors.accent} />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return "Завершено";
      case 'in-progress':
        return "В процесі";
      case 'planned':
        return "Заплановано";
      default:
        return "";
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.projectCard, { backgroundColor: colors.card }]}
            onPress={() => handleProjectPress(item.id)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
            <View style={styles.content}>
              <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
              
              <View style={styles.metaContainer}>
                <View style={styles.metaRow}>
                  <Calendar size={16} color={colors.accent} />
                  <Text style={[styles.metaText, { color: colors.accent }]}>{item.date}</Text>
                </View>
                
                <View style={styles.metaRow}>
                  {getStatusIcon(item.status)}
                  <Text style={[styles.metaText, { 
                    color: item.status === 'completed' ? colors.success : 
                           item.status === 'in-progress' ? colors.primary : colors.accent 
                  }]}>
                    {getStatusText(item.status)}
                  </Text>
                </View>
              </View>
              
              <Text style={[styles.description, { color: colors.text }]} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>{t('projectsTitle')}</Text>
            <Text style={[styles.headerSubtitle, { color: colors.accent }]}>
              {t('projectsSubtitle')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає проектів для відображення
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
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  projectCard: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 180,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 14,
  },
  description: {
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