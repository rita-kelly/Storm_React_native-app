import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { STORM_TYPES } from '@/src/constants/stormTypes';
import { ScreenShell } from '@/src/components/ui/ScreenShell';
import { ScreenHeader } from '@/src/components/ui/ScreenHeader';
import { AppButton } from '@/src/components/ui/AppButton';
import { StormTypeChip } from '@/src/components/ui/StormTypeChip';
import { useWeather } from '@/src/hooks/useWeather';
import { useStormRecords } from '@/src/hooks/useStormRecords';
import { getCurrentCoordinates } from '@/src/services/locationService';
import { fetchWeatherForLocation, getMockWeather } from '@/src/services/weatherService';
import {
  StormClassification,
  StormRecord,
  WeatherSnapshot,
} from '@/src/types';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { Radius } from '@/constants/Theme';

function generateId() {
  return `storm_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function DocumentScreen() {
  const { colors, shadow, radius } = useAppTheme();
  const { addRecord } = useStormRecords();
  const { state: weatherState } = useWeather();

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [stormType, setStormType] = useState<StormClassification>('thunderstorm');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const capturePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Camera access is needed to document storms.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.85,
      allowsEditing: true,
      aspect: [4, 3],
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.85,
      allowsEditing: true,
      aspect: [4, 3],
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const resolveWeather = async (): Promise<WeatherSnapshot> => {
    if (weatherState.status === 'success') return weatherState.data.current;
    const coords = await getCurrentCoordinates();
    if (coords) {
      const result = await fetchWeatherForLocation(coords);
      if (result.status === 'success') return result.data.current;
      return getMockWeather(coords).current;
    }
    return getMockWeather({ latitude: 0, longitude: 0 }).current;
  };

  const saveStorm = async () => {
    if (!photoUri) {
      Alert.alert('Photo required', 'Capture a photo before saving.');
      return;
    }
    setSaving(true);
    try {
      const coords =
        (await getCurrentCoordinates()) ??
        (weatherState.status === 'success'
          ? weatherState.data.location
          : { latitude: 0, longitude: 0 });
      const record: StormRecord = {
        id: generateId(),
        photoUri,
        stormType,
        notes: notes.trim(),
        weatherConditions: await resolveWeather(),
        location: coords,
        capturedAt: new Date().toISOString(),
      };
      await addRecord(record);
      Alert.alert('Saved', 'Storm documentation saved locally.');
      setPhotoUri(null);
      setNotes('');
      setStormType('thunderstorm');
    } catch {
      Alert.alert('Error', 'Failed to save storm record.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenShell>
      <ScreenHeader
        emoji="📸"
        title="Document Storm"
        subtitle="Photo + metadata for your chase log"
      />

      <View style={[styles.photoFrame, { borderRadius: radius.lg }, shadow(true)]}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={[styles.preview, { borderRadius: radius.lg }]} />
        ) : (
          <LinearGradient
            colors={['rgba(59,130,246,0.2)', 'rgba(99,102,241,0.08)']}
            style={[styles.placeholder, { borderRadius: radius.lg, borderColor: colors.border }]}>
            <Text style={styles.placeholderEmoji}>📷</Text>
            <Text style={[styles.placeholderText, { color: colors.textSecondary }]}>
              Tap camera to capture the storm
            </Text>
          </LinearGradient>
        )}
      </View>

      <View style={styles.row}>
        <AppButton label="📷 Camera" onPress={capturePhoto} style={styles.half} />
        <AppButton label="🖼️ Gallery" variant="outline" onPress={pickFromGallery} style={styles.half} />
      </View>

      <Text style={[styles.sectionLabel, { color: colors.text }]}>Classification</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {STORM_TYPES.map((t) => (
          <StormTypeChip
            key={t.value}
            type={t.value}
            label={t.label}
            selected={stormType === t.value}
            onPress={() => setStormType(t.value)}
          />
        ))}
      </ScrollView>

      <Text style={[styles.sectionLabel, { color: colors.text }]}>Field notes</Text>
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text,
            borderColor: colors.border,
            backgroundColor: colors.surface,
            borderRadius: radius.md,
          },
          shadow(false),
        ]}
        placeholder="Rotation, hail size, wall cloud behavior..."
        placeholderTextColor={colors.textSecondary}
        multiline
        numberOfLines={4}
        value={notes}
        onChangeText={setNotes}
      />

      <View style={[styles.metaBox, { backgroundColor: colors.cardOverlay, borderColor: colors.border }]}>
        <Text style={[styles.metaText, { color: colors.textSecondary }]}>
          ✓ Timestamp · ✓ GPS · ✓ Weather snapshot auto-attached
        </Text>
      </View>

      <AppButton
        label={saving ? 'Saving...' : '💾 Save Storm Record'}
        variant="success"
        size="lg"
        onPress={saveStorm}
        disabled={saving}
      />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  photoFrame: { marginBottom: 14, overflow: 'hidden' },
  preview: { width: '100%', height: 240 },
  placeholder: {
    height: 240,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderEmoji: { fontSize: 48, marginBottom: 8 },
  placeholderText: { fontSize: 14, fontWeight: '500' },
  row: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  half: { flex: 1 },
  sectionLabel: { fontSize: 15, fontWeight: '700', marginBottom: 10, letterSpacing: 0.2 },
  chipScroll: { marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 14,
    minHeight: 110,
    textAlignVertical: 'top',
    marginBottom: 14,
    fontSize: 15,
  },
  metaBox: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 18,
  },
  metaText: { fontSize: 12, fontWeight: '500' },
});
