import React from 'react';
import { StyleSheet, View, Text, Switch } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import { useThemeStore } from '@/store/themeStore';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useTranslation } from '@/hooks/useTranslation';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  const isDark = theme === 'dark';
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <View style={styles.row}>
        <Sun size={20} color={colors.accent} />
        <Text style={[styles.text, { color: colors.text }]}>
          {isDark ? "Темний режим" : "Світлий режим"}
        </Text>
        <Moon size={20} color={colors.accent} />
      </View>
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: '#767577', true: colors.primary }}
        thumbColor="#f4f3f4"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
});