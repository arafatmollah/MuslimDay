import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, Check } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { useSettingsStore } from '@/core/storage/settingsStore';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { CalculationMethodKey, MadhabKey } from '@/features/prayer/services/prayerCalculationService';

export default function PrayerSettingsModal() {
  const router = useRouter();
  const { theme } = useTheme();
  const {
    calculationMethod,
    setCalculationMethod,
    madhab,
    setMadhab,
  } = useSettingsStore();

  const {
    setCalculationMethod: setStoreMethod,
    setMadhab: setStoreMadhab,
  } = usePrayerStore();

  const handleSelectMethod = async (m: CalculationMethodKey) => {
    await setCalculationMethod(m);
    setStoreMethod(m);
  };

  const handleSelectMadhab = async (m: MadhabKey) => {
    await setMadhab(m);
    setStoreMadhab(m);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Typography variant="h3" weight="bold">Prayer Calculation Settings</Typography>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <X color={theme.colors.text} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Typography variant="title" weight="semibold" style={styles.sectionTitle}>
          Jurisprudence (Madhab)
        </Typography>

        <View style={styles.madhabRow}>
          {(['Hanafi', 'Shafi'] as MadhabKey[]).map((m) => {
            const isSelected = madhab === m;
            return (
              <Card
                key={m}
                variant={isSelected ? 'accent' : 'outlined'}
                onPress={() => handleSelectMadhab(m)}
                style={styles.madhabCard}
              >
                <Typography
                  variant="body"
                  weight="semibold"
                  align="center"
                  color={isSelected ? '#FFFFFF' : theme.colors.text}
                >
                  {m}
                </Typography>
                <Typography
                  variant="caption"
                  align="center"
                  color={isSelected ? 'rgba(255,255,255,0.85)' : theme.colors.textSecondary}
                >
                  {m === 'Hanafi' ? 'Later Asr (2x shadow)' : 'Standard (1x shadow)'}
                </Typography>
              </Card>
            );
          })}
        </View>

        <Typography variant="title" weight="semibold" style={styles.sectionTitle}>
          Calculation Authority
        </Typography>

        {[
          { key: 'Karachi', name: 'University of Islamic Sciences, Karachi (Recommended for South Asia)' },
          { key: 'MuslimWorldLeague', name: 'Muslim World League (MWL - Europe, Far East)' },
          { key: 'Egyptian', name: 'Egyptian General Authority of Survey (Africa, Middle East)' },
          { key: 'UmmAlQura', name: 'Umm Al-Qura University, Makkah (Arabian Peninsula)' },
          { key: 'Dubai', name: 'Dubai (UAE)' },
          { key: 'NorthAmerica', name: 'Islamic Society of North America (ISNA)' },
          { key: 'Singapore', name: 'MUIS (Singapore)' },
        ].map((method) => {
          const isSelected = calculationMethod === method.key;
          return (
            <Card
              key={method.key}
              variant={isSelected ? 'accent' : 'outlined'}
              onPress={() => handleSelectMethod(method.key as CalculationMethodKey)}
              style={styles.methodCard}
            >
              <View style={styles.row}>
                <Typography
                  variant="body"
                  weight="medium"
                  color={isSelected ? '#FFFFFF' : theme.colors.text}
                  style={{ flex: 1, paddingRight: 8 }}
                >
                  {method.name}
                </Typography>
                {isSelected && <Check color="#FFFFFF" size={20} />}
              </View>
            </Card>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Save & Close"
          size="lg"
          fullWidth
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 10,
  },
  madhabRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  madhabCard: {
    flex: 1,
    padding: 14,
  },
  methodCard: {
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
});
