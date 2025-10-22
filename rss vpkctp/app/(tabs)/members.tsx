import React from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function MembersScreen() {
  const router = useRouter();
  const { members } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  const handleMemberPress = (id: string) => {
    router.push(`/members/${id}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.memberCard, { backgroundColor: colors.card }]}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.memberImage}
              contentFit="cover"
              transition={300}
            />
            <View style={styles.memberInfo}>
              <Text style={[styles.memberName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.memberPosition, { color: colors.primary }]}>{item.position}</Text>
              <Text style={[styles.memberDepartment, { color: colors.accent }]}>{item.department}</Text>
              <Text 
                style={[styles.viewProfile, { color: colors.primary }]}
                onPress={() => handleMemberPress(item.id)}
              >
                {t('viewProfile')}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>{t('councilTitle')}</Text>
            <Text style={[styles.subtitle, { color: colors.accent }]}>
              {t('councilSubtitle')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає членів ради для відображення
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
  memberCard: {
    flexDirection: "row",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  memberImage: {
    width: 100,
    height: "100%",
  },
  memberInfo: {
    flex: 1,
    padding: 16,
  },
  memberName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  memberPosition: {
    fontSize: 16,
    marginBottom: 4,
  },
  memberDepartment: {
    fontSize: 14,
    marginBottom: 8,
  },
  viewProfile: {
    fontSize: 14,
    fontWeight: "600",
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