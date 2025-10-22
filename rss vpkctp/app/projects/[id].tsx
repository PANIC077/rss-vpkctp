import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Share, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Calendar, CheckCircle, Clock, AlertCircle, User, Users, Share2 } from "lucide-react-native";
import Button from "@/components/Button";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { projects } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  const project = projects.find((p) => p.id === id);
  
  if (!project) {
    return (
      <View style={[styles.notFoundContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>Проект не знайдено</Text>
        <Button 
          title={t('back')}
          onPress={() => router.back()} 
          variant="primary"
          style={{ marginTop: 16 }}
        />
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${project.title} - ${project.date}\n\nСтатус: ${getStatusText(project.status)}\n\n${project.description}`,
        title: project.title,
      });
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося поділитися проектом");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={20} color={colors.success} />;
      case 'in-progress':
        return <Clock size={20} color={colors.primary} />;
      case 'planned':
        return <AlertCircle size={20} color={colors.accent} />;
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.success;
      case 'in-progress':
        return colors.primary;
      case 'planned':
        return colors.accent;
      default:
        return colors.text;
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: project.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{project.title}</Text>
        
        <View style={[styles.infoContainer, { backgroundColor: colors.card }]}>
          <View style={styles.infoRow}>
            <Calendar size={20} color={colors.accent} />
            <Text style={[styles.infoText, { color: colors.text }]}>{project.date}</Text>
          </View>
          
          <View style={styles.infoRow}>
            {getStatusIcon(project.status)}
            <Text style={[styles.infoText, { color: getStatusColor(project.status) }]}>
              {getStatusText(project.status)}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <User size={20} color={colors.accent} />
            <Text style={[styles.infoText, { color: colors.text }]}>
              Координатор: {project.coordinator}
            </Text>
          </View>
        </View>
        
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Про проект</Text>
        <Text style={[styles.description, { color: colors.text }]}>{project.description}</Text>
        
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Учасники</Text>
        <View style={[styles.participantsContainer, { backgroundColor: colors.card }]}>
          <View style={styles.participantsHeader}>
            <Users size={20} color={colors.primary} />
            <Text style={[styles.participantsTitle, { color: colors.primary }]}>
              Залучені сторони
            </Text>
          </View>
          
          {project.participants.map((participant, index) => (
            <Text key={index} style={[styles.participant, { color: colors.text }]}>
              • {participant}
            </Text>
          ))}
        </View>
        
        <View style={styles.actionsContainer}>
          <Button
            title="Всі проекти"
            onPress={() => router.push("/projects")}
            variant="secondary"
            style={{ flex: 1 }}
          />
          
          <TouchableOpacity 
            style={[styles.shareButton, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={handleShare}
          >
            <Share2 size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  notFoundText: {
    fontSize: 18,
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    lineHeight: 32,
  },
  infoContainer: {
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoText: {
    fontSize: 16,
  },
  divider: {
    height: 1,
    marginVertical: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  participantsContainer: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  participantsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  participantsTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  participant: {
    fontSize: 16,
    marginBottom: 8,
    paddingLeft: 8,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  shareButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
});