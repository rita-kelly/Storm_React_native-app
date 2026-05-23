import { useEffect } from 'react';
import { RefreshControl, StyleSheet, View } from 'react-native';
import { ScreenShell } from '@/src/components/ui/ScreenShell';
import { ScreenHeader } from '@/src/components/ui/ScreenHeader';
import { AppButton } from '@/src/components/ui/AppButton';
import { ForecastList } from '@/src/components/weather/ForecastList';
import { WeatherCard } from '@/src/components/weather/WeatherCard';
import { WeatherNotFound } from '@/src/components/weather/WeatherNotFound';
import { WeatherSkeleton } from '@/src/components/weather/WeatherSkeleton';
import { useWeather } from '@/src/hooks/useWeather';
import { useAppTheme } from '@/src/hooks/useAppTheme';

export default function WeatherScreen() {
  const { state, refresh } = useWeather();
  const { colors } = useAppTheme();

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isLoading = state.status === 'loading' || state.status === 'idle';

  return (
    <ScreenShell
      scrollProps={{
        refreshControl: (
          <RefreshControl
            refreshing={state.status === 'loading'}
            onRefresh={() => refresh()}
            tintColor={colors.tint}
            colors={[colors.tint]}
          />
        ),
      }}>
      <ScreenHeader
        emoji="⛈️"
        title="Live Conditions"
        subtitle="Open-Meteo · GPS-accurate storm chasing data"
        badge="PULL TO REFRESH"
      />

      {isLoading && <WeatherSkeleton />}

      {state.status === 'not_found' && <WeatherNotFound onRetry={() => refresh(true)} />}

      {state.status === 'error' && (
        <View style={styles.errorBox}>
          <ScreenHeader
            emoji="⚠️"
            title="Connection Issue"
            subtitle={state.message}
          />
          <AppButton label="Retry" onPress={() => refresh()} style={styles.btn} />
          <AppButton
            label="Use Demo Data"
            variant="outline"
            onPress={() => refresh(true)}
            style={styles.btn}
          />
        </View>
      )}

      {state.status === 'success' && (
        <>
          <WeatherCard weather={state.data} isMock={state.isMock} />
          {state.data.forecast && <ForecastList forecast={state.data.forecast} />}
        </>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  errorBox: { marginTop: 8 },
  btn: { marginBottom: 10 },
});
