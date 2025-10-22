import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Globe } from 'lucide-react-native';
import { useLanguageStore } from '@/store/languageStore';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useTranslation } from '@/hooks/useTranslation';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguageStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <View style={styles.row}>
        <Globe size={20} color={colors.accent} />
        <Text style={[styles.text, { color: colors.text }]}>
          Мова
        </Text>
      </View>
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={toggleLanguage}
      >
        <Text style={styles.buttonText}>
          {language === 'uk' ? "Українська" : "English"}
        </Text>
      </TouchableOpacity>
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
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});