import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import {
  Sparkles,
  MapPin,
  Sliders,
  Bell,
  Check,
  ChevronRight,
  Compass,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { useSettingsStore } from '@/core/storage/settingsStore';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { CalculationMethodKey, MadhabKey } from '@/features/prayer/services/prayerCalculationService';

const POPULAR_CITIES = [
  { city: 'Dhaka', country: 'Bangladesh', latitude: 23.8103, longitude: 90.4125 },
  { city: 'Chittagong', country: 'Bangladesh', latitude: 22.3569, longitude: 91.7832 },
  { city: 'Sylhet', country: 'Bangladesh', latitude: 24.8949, longitude: 91.8687 },
  { city: 'Makkah', country: 'Saudi Arabia', latitude: 21.3891, longitude: 39.8579 },
  { city: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { city: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { city: 'Kuala Lumpur', country: 'Malaysia', latitude: 3.139, longitude: 101.6869 },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [step, setStep] = useState(1);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  const {
    setOnboardingCompleted,
    setCalculationMethod,
    setMadhab,
    setNotificationsEnabled,
  } = useSettingsStore();

  const { setLocation, recalculate, location } = usePrayerStore();

  const [selectedMethod, setSelectedMethodState] = useState<CalculationMethodKey>('Karachi');
  const [selectedMadhab, setSelectedMadhabState] = useState<MadhabKey>('Hanafi');
  const [enableNotifs, setEnableNotifs] = useState(true);

  const handleDetectGPS = async () => {
    setIsDetectingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Permission',
          'Permission to access location was denied. Please select your city manually below.'
        );
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      // Reverse geocode to find city/country name
      const reverse = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      const city = reverse[0]?.city || reverse[0]?.subregion || 'Detected Location';
      const country = reverse[0]?.country || '';

      setLocation({
        city,
        country,
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      Alert.alert('Location Detected', `Set to ${city}, ${country}`);
    } catch (err) {
      Alert.alert('Location Detection', 'Unable to detect location. Please pick a city.');
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleFinish = async () => {
    await setCalculationMethod(selectedMethod);
    await setMadhab(selectedMadhab);
    await setNotificationsEnabled(enableNotifs);
    if (enableNotifs) {
      try {
        await Notifications.requestPermissionsAsync();
      } catch (e) {
        // notification permissions handled gracefully
      }
    }
    recalculate();
    await setOnboardingCompleted(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.headerBar}>
        <View style={styles.stepIndicators}>
          {[1, 2, 3, 4].map((s) => (
            <View
              key={s}
              style={[
                styles.stepDot,
                {
                  backgroundColor:
                    s <= step ? theme.colors.primary : theme.isDark ? '#23342D' : '#E2E8F0',
                  width: s === step ? 28 : 8,
                },
              ]}
            />
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Step 1: Welcome */}
        {step === 1 && (
          <View style={styles.stepContainer}>
            <View style={[styles.heroIconCircle, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
              <Sparkles color={theme.colors.primary} size={48} />
            </View>

            <Typography variant="h1" weight="bold" align="center" style={styles.title}>
              Welcome to NoorDaily
            </Typography>
            <Typography variant="arabic" align="center" color={theme.colors.primary} style={styles.arabicHero}>
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </Typography>
            <Typography variant="subtitle" align="center" style={styles.subtitle}>
              Your mindful companion for daily Salah, Quran recitation, authentic Adhkar, and spiritual growth.
            </Typography>

            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <Check color={theme.colors.primary} size={20} />
                <Typography variant="body" style={styles.featureText}>
                  100% Offline-First & Private — No Account Required
                </Typography>
              </View>
              <View style={styles.featureItem}>
                <Check color={theme.colors.primary} size={20} />
                <Typography variant="body" style={styles.featureText}>
                  Precise Prayer Times with Customizable Calculation Methods
                </Typography>
              </View>
              <View style={styles.featureItem}>
                <Check color={theme.colors.primary} size={20} />
                <Typography variant="body" style={styles.featureText}>
                  Complete Holy Quran with Bengali & English Translations
                </Typography>
              </View>
            </View>

            <Button
              title="Get Started"
              size="lg"
              fullWidth
              onPress={() => setStep(2)}
              style={styles.actionButton}
            />
          </View>
        )}

        {/* Step 2: Location Setup */}
        {step === 2 && (
          <View style={styles.stepContainer}>
            <View style={[styles.heroIconCircle, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
              <MapPin color={theme.colors.primary} size={40} />
            </View>

            <Typography variant="h2" weight="bold" align="center">
              Set Your Location
            </Typography>
            <Typography variant="bodySm" align="center" color={theme.colors.textSecondary} style={styles.subtitle}>
              Prayer times and Qibla compass are computed locally based on your coordinates.
            </Typography>

            <Button
              title={isDetectingLocation ? 'Detecting Location...' : 'Use Current GPS Location'}
              variant="outline"
              size="md"
              fullWidth
              loading={isDetectingLocation}
              icon={<Compass color={theme.colors.primary} size={20} />}
              onPress={handleDetectGPS}
              style={{ marginBottom: 16 }}
            />

            <Typography variant="title" weight="semibold" style={{ marginBottom: 12 }}>
              Or Select a City:
            </Typography>

            {POPULAR_CITIES.map((c) => {
              const isSelected = location.city === c.city;
              return (
                <Card
                  key={c.city}
                  variant={isSelected ? 'accent' : 'outlined'}
                  onPress={() => setLocation(c)}
                  style={styles.cityCard}
                >
                  <View style={styles.cityRow}>
                    <View>
                      <Typography
                        variant="body"
                        weight="semibold"
                        color={isSelected ? '#FFFFFF' : theme.colors.text}
                      >
                        {c.city}
                      </Typography>
                      <Typography
                        variant="caption"
                        color={isSelected ? 'rgba(255,255,255,0.85)' : theme.colors.textSecondary}
                      >
                        {c.country}
                      </Typography>
                    </View>
                    {isSelected && <Check color="#FFFFFF" size={20} />}
                  </View>
                </Card>
              );
            })}

            <Button
              title="Next Step"
              size="lg"
              fullWidth
              onPress={() => setStep(3)}
              style={styles.actionButton}
            />
          </View>
        )}

        {/* Step 3: Calculation & Madhab */}
        {step === 3 && (
          <View style={styles.stepContainer}>
            <View style={[styles.heroIconCircle, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7' }]}>
              <Sliders color={theme.colors.accent} size={40} />
            </View>

            <Typography variant="h2" weight="bold" align="center">
              Prayer Calculation & Madhab
            </Typography>
            <Typography variant="bodySm" align="center" color={theme.colors.textSecondary} style={styles.subtitle}>
              Select the calculation convention followed by your local mosques.
            </Typography>

            <Typography variant="title" weight="semibold" style={{ marginBottom: 8 }}>
              Jurisprudence (Madhab) for Asr:
            </Typography>

            <View style={styles.madhabRow}>
              {(['Hanafi', 'Shafi'] as MadhabKey[]).map((m) => {
                const isSelected = selectedMadhab === m;
                return (
                  <Card
                    key={m}
                    variant={isSelected ? 'accent' : 'outlined'}
                    onPress={() => setSelectedMadhabState(m)}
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
                      {m === 'Hanafi' ? 'Shadow factor 2x' : 'Shadow factor 1x'}
                    </Typography>
                  </Card>
                );
              })}
            </View>

            <Typography variant="title" weight="semibold" style={{ marginTop: 16, marginBottom: 8 }}>
              Calculation Authority:
            </Typography>

            {[
              { key: 'Karachi', name: 'University of Islamic Sciences, Karachi (Bangladesh/Pakistan/India)' },
              { key: 'MuslimWorldLeague', name: 'Muslim World League (MWL)' },
              { key: 'Egyptian', name: 'Egyptian General Authority of Survey' },
              { key: 'UmmAlQura', name: 'Umm Al-Qura University, Makkah' },
              { key: 'NorthAmerica', name: 'ISNA (North America)' },
            ].map((method) => {
              const isSelected = selectedMethod === method.key;
              return (
                <Card
                  key={method.key}
                  variant={isSelected ? 'accent' : 'outlined'}
                  onPress={() => setSelectedMethodState(method.key as CalculationMethodKey)}
                  style={styles.methodCard}
                >
                  <View style={styles.cityRow}>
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

            <Button
              title="Next Step"
              size="lg"
              fullWidth
              onPress={() => setStep(4)}
              style={styles.actionButton}
            />
          </View>
        )}

        {/* Step 4: Notification Permissions */}
        {step === 4 && (
          <View style={styles.stepContainer}>
            <View style={[styles.heroIconCircle, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
              <Bell color={theme.colors.primary} size={40} />
            </View>

            <Typography variant="h2" weight="bold" align="center">
              Salah Reminders & Adhan
            </Typography>
            <Typography variant="bodySm" align="center" color={theme.colors.textSecondary} style={styles.subtitle}>
              Never miss a prayer. NoorDaily schedules local notifications right on your device.
            </Typography>

            <Card variant="outlined" style={styles.notifOptionCard}>
              <View style={styles.notifRow}>
                <View style={{ flex: 1 }}>
                  <Typography variant="title" weight="semibold">
                    Enable Prayer Reminders
                  </Typography>
                  <Typography variant="bodySm" color={theme.colors.textSecondary}>
                    Timely alerts for Fajr, Dhuhr, Asr, Maghrib, and Isha.
                  </Typography>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setEnableNotifs(!enableNotifs)}
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: enableNotifs ? theme.colors.primary : 'transparent',
                      borderColor: enableNotifs ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                >
                  {enableNotifs && <Check color="#FFFFFF" size={16} />}
                </TouchableOpacity>
              </View>
            </Card>

            <Button
              title="Complete Setup & Enter App"
              size="lg"
              fullWidth
              onPress={handleFinish}
              style={styles.actionButton}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  stepIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  stepDot: {
    height: 8,
    borderRadius: 4,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  stepContainer: {
    alignItems: 'center',
  },
  heroIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    marginBottom: 8,
  },
  arabicHero: {
    marginVertical: 8,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 24,
    lineHeight: 22,
  },
  featureList: {
    width: '100%',
    marginVertical: 16,
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    flex: 1,
  },
  cityCard: {
    width: '100%',
    padding: 14,
    marginBottom: 8,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  madhabRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 8,
  },
  madhabCard: {
    flex: 1,
    padding: 14,
  },
  methodCard: {
    width: '100%',
    padding: 14,
    marginBottom: 8,
  },
  notifOptionCard: {
    width: '100%',
    padding: 18,
    marginVertical: 16,
  },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButton: {
    marginTop: 24,
  },
});
