import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking, Share, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Mail, BookOpen, Share2 } from "lucide-react-native";
import Button from "@/components/Button";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function MemberDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { members } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  const member = members.find((m) => m.id === id);
  
  if (!member) {
    return (
      <View style={[styles.notFoundContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>Члена ради не знайдено</Text>
        <Button 
          title="Назад"
          onPress={() => router.back()} 
          variant="primary"
          style={{ marginTop: 16 }}
        />
      </View>
    );
  }

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${member.email}`).catch(() => {
      Alert.alert("Помилка", "Не вдалося відкрити додаток електронної пошти");
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${member.name} - ${member.position}, ${member.department}\n\nEmail: ${member.email}`,
        title: `Профіль члена студентської ради: ${member.name}`,
      });
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося поділитися профілем");
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Image
          source={{ uri: member.imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
        
        <View style={styles.headerContent}>
          <Text style={[styles.name, { color: colors.text }]}>{member.name}</Text>
          <Text style={[styles.position, { color: colors.primary }]}>{member.position}</Text>
          <Text style={[styles.department, { color: colors.accent }]}>{member.department}</Text>
        </View>
      </View>
      
      <View style={styles.content}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BookOpen size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Біографія</Text>
          </View>
          <Text style={[styles.bio, { color: colors.text }]}>{member.bio}</Text>
        </View>
        
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        
        <View style={styles.contactSection}>
          <Text style={[styles.contactTitle, { color: colors.text }]}>Контактна інформація</Text>
          <TouchableOpacity 
            style={[styles.emailButton, { backgroundColor: colors.card }]}
            onPress={handleEmailPress}
          >
            <Mail size={20} color={colors.primary} />
            <Text style={[styles.emailText, { color: colors.primary }]}>{member.email}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.actionsContainer}>
          <Button
            title="Переглянути всіх членів ради"
            onPress={() => router.push("/members")}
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
  header: {
    padding: 24,
    alignItems: "center",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 16,
  },
  headerContent: {
    alignItems: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  position: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  department: {
    fontSize: 16,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
  },
  divider: {
    height: 1,
    marginBottom: 24,
  },
  contactSection: {
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  emailButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  emailText: {
    fontSize: 16,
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
  allMembersButton: {
    marginBottom: 24,
  },
});