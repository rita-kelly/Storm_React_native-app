import { StormClassification } from '@/src/types';

export const STORM_TYPES: { value: StormClassification; label: string }[] = [
  { value: 'thunderstorm', label: 'Thunderstorm' },
  { value: 'tornado', label: 'Tornado' },
  { value: 'hail', label: 'Hail' },
  { value: 'squall', label: 'Squall Line' },
  { value: 'hurricane', label: 'Hurricane' },
  { value: 'other', label: 'Other' },
];
