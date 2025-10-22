import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";

import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import EventCard from "@/components/EventCard";
import NewsCard from "@/components/NewsCard";
import MemberCard from "@/components/MemberCard";
import ProjectCard from "@/components/ProjectCard";

import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function HomeScreen() {
  const router = useRouter();
  const { events, news, members, projects } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  const recentEvents = events.slice(0, 2);
  const recentNews = news.slice(0, 2);
  const featuredMembers = members.slice(0, 4);
  const recentProjects = projects.slice(0, 2);

  const handleEventPress = (id: string) => {
    router.push(`/events/${id}`);
  };

  const handleNewsPress = (id: string) => {
    router.push(`/news/${id}`);
  };

  const handleMemberPress = (id: string) => {
    router.push(`/members/${id}`);
  };
  
  const handleProjectPress = (id: string) => {
    router.push(`/projects/${id}`);
  };

  const navigateToAllEvents = () => {
    router.push("/events");
  };

  const navigateToAllNews = () => {
    router.push("/news");
  };

  const navigateToAllMembers = () => {
    router.push("/members");
  };
  
  const navigateToAllProjects = () => {
    router.push("/projects");
  };

  const navigateToSettings = () => {
    router.push("/settings");
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <Hero
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
        imageUrl="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2071&auto=format&fit=crop"
        buttonText={t('learnMore')}
        onButtonPress={() => router.push("/members")}
      />

      <View style={styles.content}>
        <SectionHeader title={t('upcomingEvents')} onSeeAll={navigateToAllEvents} />
        <View style={styles.eventsContainer}>
          {recentEvents.length > 0 ? (
            recentEvents.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                imageUrl={event.imageUrl}
                onPress={handleEventPress}
              />
            ))
          ) : (
            <View style={[styles.emptyContainer, { backgroundColor: colors.card }]}>
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Немає запланованих подій
              </Text>
            </View>
          )}
        </View>
        
        <SectionHeader title={t('projects')} onSeeAll={navigateToAllProjects} />
        <View style={styles.projectsContainer}>
          {recentProjects.length > 0 ? (
            recentProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                date={project.date}
                status={project.status}
                imageUrl={project.imageUrl}
                onPress={handleProjectPress}
              />
            ))
          ) : (
            <View style={[styles.emptyContainer, { backgroundColor: colors.card }]}>
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Немає проектів для відображення
              </Text>
            </View>
          )}
        </View>

        <SectionHeader title={t('latestNews')} onSeeAll={navigateToAllNews} />
        <View style={styles.newsContainer}>
          {recentNews.length > 0 ? (
            recentNews.map((item) => (
              <NewsCard
                key={item.id}
                id={item.id}
                title={item.title}
                date={item.date}
                excerpt={item.excerpt}
                imageUrl={item.imageUrl}
                onPress={handleNewsPress}
              />
            ))
          ) : (
            <View style={[styles.emptyContainer, { backgroundColor: colors.card }]}>
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Немає новин для відображення
              </Text>
            </View>
          )}
        </View>

        <SectionHeader title={t('councilMembers')} onSeeAll={navigateToAllMembers} />
        {featuredMembers.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.membersContainer}
          >
            {featuredMembers.map((member) => (
              <MemberCard
                key={member.id}
                id={member.id}
                name={member.name}
                position={member.position}
                imageUrl={member.imageUrl}
                onPress={handleMemberPress}
              />
            ))}
          </ScrollView>
        ) : (
          <View style={[styles.emptyContainer, { backgroundColor: colors.card, marginHorizontal: 16 }]}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає членів ради для відображення
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.contactButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push("/resources")}
        >
          <View style={styles.contactContent}>
            <View>
              <Text style={[styles.contactTitle, { color: colors.text }]}>{t('needHelp')}</Text>
              <Text style={[styles.contactSubtitle, { color: colors.accent }]}>
                {t('accessResources')}
              </Text>
            </View>
            <ChevronRight size={24} color={colors.primary} />
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.settingsButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={navigateToSettings}
        >
          <View style={styles.contactContent}>
            <View>
              <Text style={[styles.contactTitle, { color: colors.text }]}>{t('settings')}</Text>
              <Text style={[styles.contactSubtitle, { color: colors.accent }]}>
                Змінити мову та тему додатку
              </Text>
            </View>
            <ChevronRight size={24} color={colors.primary} />
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingVertical: 24,
  },
  eventsContainer: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  projectsContainer: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  newsContainer: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  membersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    marginBottom: 32,
  },
  contactButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  settingsButton: {
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  contactContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 14,
  },
  emptyContainer: {
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});