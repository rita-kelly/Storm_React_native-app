import { EmptyState } from '@/src/components/ui/EmptyState';

export function WeatherNotFound({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyState
      emoji="🌩️"
      title="Weather Not Found"
      message="We couldn't load conditions for your location. Check your connection or try demo data."
      actionLabel="Try Demo Data"
      onAction={onRetry}
    />
  );
}
