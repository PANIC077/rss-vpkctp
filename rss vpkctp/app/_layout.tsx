import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });
  const { theme, colors } = useAppTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (error) {
      console.error(error);
      throw error;
    }
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const { theme, colors } = useAppTheme();
  const { t } = useTranslation();
  
  return (
    <>
      <StatusBar style={theme === 'dark' ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerBackTitle: t('back'),
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.primary,
          headerTitleStyle: {
            fontWeight: "600",
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="events/[id]" 
          options={{ 
            title: t('events'),
            headerBackTitle: t('events'),
          }} 
        />
        <Stack.Screen 
          name="news/[id]" 
          options={{ 
            title: t('news'),
            headerBackTitle: t('news'),
          }} 
        />
        <Stack.Screen 
          name="projects/[id]" 
          options={{ 
            title: t('projects'),
            headerBackTitle: t('projects'),
          }} 
        />
        <Stack.Screen 
          name="members/[id]" 
          options={{ 
            title: t('viewProfile'),
            headerBackTitle: t('council'),
          }} 
        />
        <Stack.Screen 
          name="events/index" 
          options={{ 
            title: t('events'),
          }} 
        />
        <Stack.Screen 
          name="news/index" 
          options={{ 
            title: t('news'),
          }} 
        />
        <Stack.Screen 
          name="projects/index" 
          options={{ 
            title: t('projects'),
          }} 
        />
        <Stack.Screen 
          name="members/index" 
          options={{ 
            title: t('council'),
          }} 
        />
        <Stack.Screen 
          name="resources/index" 
          options={{ 
            title: t('resources'),
          }} 
        />
        <Stack.Screen 
          name="admin/index" 
          options={{ 
            title: t('adminPanel'),
          }} 
        />
        <Stack.Screen 
          name="admin/login" 
          options={{ 
            title: t('adminLogin'),
            headerBackTitle: t('back'),
          }} 
        />
        <Stack.Screen 
          name="admin/events" 
          options={{ 
            title: t('manageEvents'),
            headerBackTitle: t('admin'),
          }} 
        />
        <Stack.Screen 
          name="admin/news" 
          options={{ 
            title: t('manageNews'),
            headerBackTitle: t('admin'),
          }} 
        />
        <Stack.Screen 
          name="admin/projects" 
          options={{ 
            title: t('manageProjects'),
            headerBackTitle: t('admin'),
          }} 
        />
        <Stack.Screen 
          name="admin/members" 
          options={{ 
            title: t('manageMembers'),
            headerBackTitle: t('admin'),
          }} 
        />
        <Stack.Screen 
          name="admin/resources" 
          options={{ 
            title: t('manageResources'),
            headerBackTitle: t('admin'),
          }} 
        />
        <Stack.Screen 
          name="settings" 
          options={{ 
            title: t('settings'),
          }} 
        />
      </Stack>
    </>
  );
}