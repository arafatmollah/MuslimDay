import React from 'react';
import { View, StyleSheet, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  User,
  Settings,
  Bell,
  Moon,
  Shield,
  Crown,
  MapPin,
  SlidersHorizontal,
  Info,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { useSettingsStore } from '@/core/storage/settingsStore';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';

export default function ProfileTab() {
  const router = useRouter();
  const { theme, isDark, toggleTheme } = useTheme();
  const {
    language,
    setLanguage,
    calculationMethod,
    madhab,
    notificationsEnabled,
    setNotificationsEnabled,
  } = useSettingsStore();
  const { location } = usePrayerStore();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* User Card */}
        <View style={styles.header}>
          <Typography variant="h2" weight="bold">Settings & Profile</Typography>
        </View>

        <Card variant="accent" style={styles.premiumCard}>
          <View style={styles.premiumHeader}>
            <View>
              <Badge label="FREE PLAN" variant="accent" />
              <Typography variant="h3" color="#FFFFFF" weight="bold" style={styles.premiumTitle}>
                NoorDaily Companion
              </Typography>
              <Typography variant="bodySm" color="rgba(255,255,255,0.9)">
                Core Islamic features will always remain free.
              </Typography>
            </View>
            <Crown color="#D4AF37" size={36} />
          </View>
        </Card>

        {/* Prayer Configuration Section */}
        <View style={styles.sectionHeader}>
          <Typography variant="title" weight="semibold">Prayer Settings</Typography>
        </View>

        <Card variant="outlined" style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <MapPin color={theme.colors.primary} size={20} />
              <View style={styles.settingText}>
                <Typography variant="body" weight="medium">Location</Typography>
                <Typography variant="caption">{location.city}, {location.country}</Typography>
              </View>
            </View>
            <Button
              title="Change"
              variant="outline"
              size="sm"
              onPress={() => router.push('/modal/prayer-settings')}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <SlidersHorizontal color={theme.colors.primary} size={20} />
              <View style={styles.settingText}>
                <Typography variant="body" weight="medium">Method & Madhab</Typography>
                <Typography variant="caption">{calculationMethod} • {madhab}</Typography>
              </View>
            </View>
            <Button
              title="Configure"
              variant="outline"
              size="sm"
              onPress={() => router.push('/modal/prayer-settings')}
            />
          </View>
        </Card>

        {/* App Preferences */}
        <View style={styles.sectionHeader}>
          <Typography variant="title" weight="semibold">Preferences</Typography>
        </View>

        <Card variant="outlined" style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Moon color={theme.colors.primary} size={20} />
              <View style={styles.settingText}>
                <Typography variant="body" weight="medium">Dark Mode</Typography>
                <Typography variant="caption">{isDark ? 'Enabled' : 'Disabled'}</Typography>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Bell color={theme.colors.primary} size={20} />
              <View style={styles.settingText}>
                <Typography variant="body" weight="medium">Prayer Notifications</Typography>
                <Typography variant="caption">Azan and reminder alerts</Typography>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </Card>

        {/* Dashboard Customization Button */}
        <Card
          variant="outlined"
          onPress={() => router.push('/modal/widget-settings')}
          style={styles.customizerCard}
        >
          <View style={styles.settingInfo}>
            <SlidersHorizontal color={theme.colors.secondary} size={22} />
            <View style={styles.settingText}>
              <Typography variant="title" weight="semibold">Customize Dashboard</Typography>
              <Typography variant="bodySm" color={theme.colors.textSecondary}>
                Rearrange and toggle home widgets
              </Typography>
            </View>
          </View>
        </Card>

        {/* About Card */}
        <Card variant="subtle" style={styles.aboutCard}>
          <View style={styles.aboutHeader}>
            <Info color={theme.colors.primary} size={20} />
            <Typography variant="title" weight="semibold" style={{ marginLeft: 8 }}>
              NoorDaily v1.0.0
            </Typography>
          </View>
          <Typography variant="bodySm" color={theme.colors.textSecondary} style={{ marginTop: 6 }}>
            Designed for mindful Islamic living. All calculations are performed 100% locally on your device for complete privacy and offline dependability.
          </Typography>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 16 },
  premiumCard: { padding: 20, marginBottom: 24 },
  premiumHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  premiumTitle: {
    marginTop: 8,
    marginBottom: 4,
  },
  sectionHeader: {
    marginBottom: 10,
    marginTop: 8,
  },
  settingCard: {
    padding: 16,
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: 14,
  },
  customizerCard: {
    padding: 18,
    marginBottom: 16,
  },
  aboutCard: {
    padding: 16,
    marginTop: 8,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
