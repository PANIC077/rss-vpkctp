import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Share, Linking, Alert, Platform } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Calendar, Clock, MapPin, Share2 } from "lucide-react-native";
import Button from "@/components/Button";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { events } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  const event = events.find((e) => e.id === id);
  
  if (!event) {
    return (
      <View style={[styles.notFoundContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>Подію не знайдено</Text>
        <Button 
          title="Назад"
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
        message: `${event.title} - ${event.date}, ${event.time} @ ${event.location}. ${event.registrationLink || ""}`,
        title: event.title,
      });
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося поділитися подією");
    }
  };

  const handleRegister = () => {
    if (event.registrationLink) {
      Linking.openURL(event.registrationLink).catch(() => {
        Alert.alert("Помилка", "Не вдалося відкрити посилання для реєстрації");
      });
    } else {
      Alert.alert("Інформація", "Реєстрація на цю подію недоступна");
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: event.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{event.title}</Text>
        
        <View style={[styles.detailsContainer, { backgroundColor: colors.card }]}>
          <View style={styles.detailRow}>
            <Calendar size={20} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.text }]}>{event.date}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Clock size={20} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.text }]}>{event.time}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <MapPin size={20} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.text }]}>{event.location}</Text>
          </View>
        </View>
        
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Про цю подію</Text>
        <Text style={[styles.description, { color: colors.text }]}>{event.description}</Text>
        
        <View style={styles.actionsContainer}>
          <Button
            title="Зареєструватися"
            onPress={handleRegister}
            variant="primary"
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
  },
  detailsContainer: {
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  detailText: {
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